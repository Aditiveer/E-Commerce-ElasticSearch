import { Client } from '@elastic/elasticsearch';
import { env } from './env.js';

export const esClient = new Client({ node: env.elasticHost });

export async function ensureProductsIndex() {
  const index = 'products';
  const exists = await esClient.indices.exists({ index });
  if (!exists.body) {
    await esClient.indices.create({
      index,
      body: {
        settings: {
          analysis: {
            filter: {
              autocomplete_filter: {
                type: 'edge_ngram',
                min_gram: 1,
                max_gram: 20
              }
            },
            analyzer: {
              autocomplete: {
                type: 'custom',
                tokenizer: 'standard',
                filter: ['lowercase', 'autocomplete_filter']
              },
              text_analyzer: {
                type: 'custom',
                tokenizer: 'standard',
                filter: ['lowercase']
              }
            }
          }
        },
        mappings: {
          properties: {
            name: { type: 'text', analyzer: 'text_analyzer', search_analyzer: 'standard' },
            name_suggest: { type: 'completion' },
            description: { type: 'text', analyzer: 'text_analyzer' },
            category: { type: 'keyword' },
            brand: { type: 'keyword' },
            price: { type: 'float' },
            rating: { type: 'float' },
            stock: { type: 'integer' },
            image: { type: 'keyword' },
            createdAt: { type: 'date' }
          }
        }
      }
    });
  }
}


