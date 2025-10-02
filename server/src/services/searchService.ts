import { Client } from '@elastic/elasticsearch';

const node = process.env.ELASTICSEARCH_NODE || 'http://localhost:9200';
const isTestEnv = process.env.NODE_ENV === 'test';
let client: Client | null = null;

if (!isTestEnv) {
  try {
    client = new Client({ node });
  } catch (error) {
    console.warn('Elasticsearch client not initialized', error);
  }
}

export const indexKnowledgeObject = async (id: string, body: Record<string, unknown>) => {
  if (!client || isTestEnv) return;
  try {
    await client.index({ index: 'knowledge-objects', id, body });
  } catch (error) {
    console.warn('Failed to index knowledge object', error);
  }
};

export const searchKnowledgeObjects = async (query: Record<string, unknown>) => {
  if (!client || isTestEnv) {
    return { hits: { hits: [] } };
  }
  try {
    const result = await client.search({ index: 'knowledge-objects', body: query });
    return result;
  } catch (error) {
    console.warn('Failed to search knowledge objects', error);
    return { hits: { hits: [] } };
  }
};
