import { Product } from '../models/Product.js';
import { indexProduct, removeProduct, updateProductIndex } from './elasticsearchService.js';

export async function listProducts({ page = 1, limit = 12 }) {
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Product.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Product.countDocuments()
  ]);
  return { items, total };
}

export async function getProduct(id) {
  const item = await Product.findById(id);
  if (!item) throw new Error('Product not found');
  return item;
}

export async function createProduct(data) {
  const product = await Product.create(data);
  await indexProduct(product);
  return product;
}

export async function updateProduct(id, data) {
  const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!product) throw new Error('Product not found');
  await updateProductIndex(product);
  return product;
}

export async function deleteProduct(id) {
  const product = await Product.findByIdAndDelete(id);
  if (product) {
    await removeProduct(id);
  }
  return { deleted: !!product };
}


