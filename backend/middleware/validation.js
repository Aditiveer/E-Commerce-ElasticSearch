export function validateProduct(req, res, next) {
  const { name, description, category, price, rating, brand, stock, image } = req.body || {};
  const errors = [];
  if (!name) errors.push('name');
  if (!description) errors.push('description');
  if (!category) errors.push('category');
  if (price === undefined) errors.push('price');
  if (rating === undefined) errors.push('rating');
  if (!brand) errors.push('brand');
  if (stock === undefined) errors.push('stock');
  if (!image) errors.push('image');
  if (errors.length) return res.status(400).json({ message: 'Missing fields', fields: errors });
  next();
}


