import { esClient } from '../config/elasticsearch.js';

const INDEX = 'products';

export async function indexProduct(product) {
  const body = {
    name: product.name,
    name_suggest: product.name,
    description: product.description,
    category: product.category,
    brand: product.brand,
    price: product.price,
    rating: product.rating,
    stock: product.stock,
    image: product.image,
    createdAt: product.createdAt
  };
  await esClient.index({ index: INDEX, id: product._id.toString(), body, refresh: 'true' });
}

export async function removeProduct(id) {
  await esClient.delete({ index: INDEX, id, refresh: 'true' }).catch(() => {});
}

export async function updateProductIndex(product) {
  await indexProduct(product);
}

export async function searchProducts({
  q,
  minPrice,
  maxPrice,
  category,
  brand,
  minRating,
  page = 1,
  limit = 12
}) {
  const from = (Number(page) - 1) * Number(limit);
  const must = [];
  const filter = [];

  if (q) {
    must.push({
      multi_match: {
        query: q,
        fields: ['name^3', 'description'],
        fuzziness: 'AUTO'
      }
    });
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    const range = {};
    if (minPrice !== undefined) range.gte = Number(minPrice);
    if (maxPrice !== undefined) range.lte = Number(maxPrice);
    filter.push({ range: { price: range } });
  }

  if (category) {
    const categories = Array.isArray(category) ? category : [category];
    filter.push({ terms: { category: categories } });
  }

  if (brand) {
    const brands = Array.isArray(brand) ? brand : [brand];
    filter.push({ terms: { brand: brands } });
  }

  if (minRating !== undefined) {
    filter.push({ range: { rating: { gte: Number(minRating) } } });
  }

  const body = {
    from,
    size: Number(limit),
    query: {
      bool: { must, filter }
    },
    aggs: {
      categories: { terms: { field: 'category' } },
      brands: { terms: { field: 'brand' } },
      ratings: { histogram: { field: 'rating', interval: 1, min_doc_count: 0 } },
      price_ranges: {
        range: {
          field: 'price',
          ranges: [
            { to: 500 },
            { from: 500, to: 1000 },
            { from: 1000, to: 2000 },
            { from: 2000 }
          ]
        }
      }
    }
  };

  const result = await esClient.search({ index: INDEX, body });
  const hits = result.body.hits.hits.map((h) => ({ id: h._id, score: h._score, ...h._source }));
  const total = typeof result.body.hits.total === 'number' ? result.body.hits.total : result.body.hits.total.value;
  const aggs = result.body.aggregations || {};
  return { results: hits, total, aggs };
}

export async function getSuggestions(q) {
  if (!q) return [];
  const body = {
    suggest: {
      product_suggest: {
        prefix: q,
        completion: { field: 'name_suggest', fuzzy: { fuzziness: 2 } }
      }
    }
  };
  const result = await esClient.search({ index: INDEX, body });
  const options = result.body.suggest.product_suggest[0].options || [];
  return [...new Set(options.map((o) => o.text))].slice(0, 10);
}


