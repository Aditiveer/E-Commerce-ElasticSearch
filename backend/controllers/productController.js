import { listProducts, getProduct, createProduct, updateProduct, deleteProduct } from '../services/productService.js';

export async function getAll(req, res, next) {
  try {
    const { page, limit } = req.query;
    const result = await listProducts({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const product = await getProduct(id);
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

export async function update(req, res, next) {
  try {
    const { id } = req.params;
    const product = await updateProduct(id, req.body);
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    const { id } = req.params;
    const result = await deleteProduct(id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}


