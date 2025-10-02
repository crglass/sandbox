import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../src/app';

jest.mock('../src/models/KnowledgeObject');

let token: string;

beforeAll(async () => {
  token = jwt.sign({ userId: 'tester' }, process.env.JWT_SECRET!);
});

afterAll(async () => {
  jest.clearAllMocks();
});

describe('Knowledge Objects API', () => {
  const authHeader = () => ({ Authorization: `Bearer ${token}` });

  it('creates a new knowledge object with metadata and versioning', async () => {
    const response = await request(app)
      .post('/api/knowledge-objects')
      .set(authHeader())
      .send({
        title: 'Global Policy Brief',
        objectType: 'policy-brief',
        region: 'Global',
        topics: ['equity', 'mobility'],
        doi: '10.1234/example-doi',
        metadata: {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: 'Global Policy Brief',
          about: 'International mobility strategies'
        },
        payload: {
          summary: 'Key policy recommendations for cross-border partnerships.'
        },
        serviceSpec: {
          openapi: '3.0.0',
          info: { title: 'Policy Brief Service', version: '1.0.0' },
          paths: {}
        },
        deploymentConfig: {
          runtime: 'nodejs18',
          memory: '512Mi'
        }
      })
      .expect(201);

    expect(response.body.title).toBe('Global Policy Brief');
    expect(response.body.versions).toHaveLength(1);
    expect(response.body.metadata['@type']).toBe('CreativeWork');
  });

  it('retrieves objects via faceted search filters', async () => {
    await request(app)
      .post('/api/knowledge-objects')
      .set(authHeader())
      .send({
        title: 'Regional Data Visualization',
        objectType: 'data-visualization',
        region: 'Europe',
        topics: ['funding'],
        doi: '10.5678/example-doi',
        metadata: {
          '@context': 'https://schema.org',
          '@type': 'Dataset',
          name: 'Regional Data Visualization',
          about: 'Funding trends in European HE'
        },
        payload: {
          chartType: 'line'
        },
        serviceSpec: { openapi: '3.0.0', info: { title: 'Data Viz', version: '1.0.0' }, paths: {} },
        deploymentConfig: { runtime: 'nodejs18', memory: '1Gi' }
      })
      .expect(201);

    const response = await request(app)
      .get('/api/knowledge-objects?region=Europe&objectType=data-visualization')
      .set(authHeader())
      .expect(200);

    expect(response.body.results).toHaveLength(1);
    expect(response.body.results[0].title).toBe('Regional Data Visualization');
  });

  it('creates new versions and tracks relationships', async () => {
    const create = await request(app)
      .post('/api/knowledge-objects')
      .set(authHeader())
      .send({
        title: 'Research Summary',
        objectType: 'research-summary',
        region: 'Asia',
        topics: ['governance'],
        doi: '10.9999/example-doi',
        metadata: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          name: 'Research Summary'
        },
        payload: { content: 'Initial findings.' },
        serviceSpec: { openapi: '3.0.0', info: { title: 'Research Summary', version: '1.0.0' }, paths: {} },
        deploymentConfig: { runtime: 'nodejs18', memory: '512Mi' },
        relationships: {
          citations: [],
          dependencies: [],
          thematic: []
        }
      })
      .expect(201);

    const id = create.body._id;

    const update = await request(app)
      .post(`/api/knowledge-objects/${id}/versions`)
      .set(authHeader())
      .send({
        metadata: {
          name: 'Research Summary Revised'
        },
        payload: { content: 'Updated findings.' },
        relationships: {
          citations: ['10.1234/example-doi'],
          dependencies: [create.body.doi],
          thematic: ['equity']
        }
      })
      .expect(201);

    expect(update.body.versions).toHaveLength(2);
    expect(update.body.relationships.citations).toContain('10.1234/example-doi');
  });

  it('exports a collection report', async () => {
    const response = await request(app)
      .post('/api/collections/export')
      .set(authHeader())
      .send({
        format: 'pdf',
        objectIds: [],
        metadata: { title: 'Custom Report' }
      })
      .expect(200);

    expect(response.body.format).toBe('pdf');
    expect(response.body.content).toContain('Custom Report');
  });
});
