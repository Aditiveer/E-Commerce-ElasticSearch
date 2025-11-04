import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 5000 },
    category: { type: String, required: true, enum: ['Laptops', 'Desktops', 'Accessories'] },
    price: { type: Number, required: true, min: 0 },
    rating: { type: Number, required: true, min: 0, max: 5 },
    brand: { type: String, required: true, enum: ['Dell', 'ASUS', 'Lenovo', 'HP', 'MSI', 'Corsair', 'Apple'] },
    stock: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export const Product = mongoose.model('Product', ProductSchema);


