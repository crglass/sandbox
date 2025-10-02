export type KnowledgeObjectType = 'policy-brief' | 'data-visualization' | 'research-summary' | 'case-study' | 'analytical-framework';

export interface Relationship {
  citations: string[];
  dependencies: string[];
  thematic: string[];
}

export interface KnowledgeObject {
  id: string;
  title: string;
  objectType: KnowledgeObjectType;
  region: string;
  topics: string[];
  doi: string;
  createdAt: string;
  metadata: Record<string, unknown>;
  payload: Record<string, unknown>;
  relationships: Relationship;
}

export const knowledgeObjects: KnowledgeObject[] = [
  {
    id: '1',
    title: 'Equitable Access Policy Brief',
    objectType: 'policy-brief',
    region: 'Global',
    topics: ['equity', 'access'],
    doi: '10.1000/policy-brief',
    createdAt: '2023-07-01',
    metadata: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: 'Equitable Access Policy Brief'
    },
    payload: { summary: 'Strategies for inclusive mobility across international campuses.' },
    relationships: {
      citations: ['10.5555/research-summary'],
      dependencies: [],
      thematic: ['governance']
    }
  },
  {
    id: '2',
    title: 'European Funding Visualization',
    objectType: 'data-visualization',
    region: 'Europe',
    topics: ['funding', 'finance'],
    doi: '10.1000/data-viz',
    createdAt: '2023-03-15',
    metadata: {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'European Funding Visualization'
    },
    payload: { chartType: 'choropleth' },
    relationships: {
      citations: [],
      dependencies: ['10.1000/policy-brief'],
      thematic: ['finance']
    }
  },
  {
    id: '3',
    title: 'Asia-Pacific Governance Case Study',
    objectType: 'case-study',
    region: 'Asia-Pacific',
    topics: ['governance', 'leadership'],
    doi: '10.1000/case-study',
    createdAt: '2022-12-20',
    metadata: {
      '@context': 'https://schema.org',
      '@type': 'Report',
      name: 'Asia-Pacific Governance Case Study'
    },
    payload: { narrative: 'In-depth look at collaborative policy interventions.' },
    relationships: {
      citations: ['10.1000/policy-brief'],
      dependencies: ['10.1000/data-viz'],
      thematic: ['leadership']
    }
  }
];
