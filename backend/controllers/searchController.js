import { searchProducts, getSuggestions } from '../services/elasticsearchService.js';

export async function search(req, res, next) {
  try {
    const { q, minPrice, maxPrice, category, brand, minRating, page, limit } = req.query;
    const categories = req.query.category || undefined;
    const brands = req.query.brand || undefined;
    const result = await searchProducts({
      q,
      minPrice,
      maxPrice,
      category: categories,
      brand: brands,
      minRating,
      page,
      limit
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function suggestions(req, res, next) {
  try {
    const { q } = req.query;
    const result = await getSuggestions(q);
    res.json({ suggestions: result });
  } catch (err) {
    next(err);
  }
}


