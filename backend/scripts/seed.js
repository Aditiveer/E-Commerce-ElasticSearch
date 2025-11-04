import { connectMongo } from '../config/database.js';
import { esClient, ensureProductsIndex } from '../config/elasticsearch.js';
import { Product } from '../models/Product.js';

async function run() {
  try {
    await connectMongo();
    await ensureProductsIndex();

    await Product.deleteMany({});
    await esClient.indices.delete({ index: 'products' }).catch(() => {});
    await ensureProductsIndex();

    const sample = [
      {
        name: 'Dell XPS 13',
        description: 'Compact premium ultrabook with Intel Core i7 and 16GB RAM',
        category: 'Laptops',
        price: 1299,
        rating: 4.6,
        brand: 'Dell',
        stock: 25,
        image: 'https://via.placeholder.com/300x200?text=Dell+XPS+13'
      },
      {
        name: 'ASUS ROG Strix G15',
        description: 'Gaming laptop with RTX graphics and high refresh display',
        category: 'Laptops',
        price: 1599,
        rating: 4.7,
        brand: 'ASUS',
        stock: 18,
        image: 'https://via.placeholder.com/300x200?text=ASUS+ROG+Strix+G15'
      },
      {
        name: 'Lenovo ThinkPad X1 Carbon',
        description: 'Business laptop with durable build and excellent keyboard',
        category: 'Laptops',
        price: 1799,
        rating: 4.8,
        brand: 'Lenovo',
        stock: 20,
        image: 'https://via.placeholder.com/300x200?text=ThinkPad+X1+Carbon'
      },
      {
        name: 'HP Envy Desktop',
        description: 'Powerful desktop for productivity and content creation',
        category: 'Desktops',
        price: 1099,
        rating: 4.4,
        brand: 'HP',
        stock: 15,
        image: 'https://via.placeholder.com/300x200?text=HP+Envy+Desktop'
      },
      {
        name: 'MSI MPG Gaming Desktop',
        description: 'High-performance gaming desktop with RGB and liquid cooling',
        category: 'Desktops',
        price: 2199,
        rating: 4.5,
        brand: 'MSI',
        stock: 10,
        image: 'https://via.placeholder.com/300x200?text=MSI+Gaming+Desktop'
      },
      {
        name: 'Corsair K70 Mechanical Keyboard',
        description: 'RGB mechanical keyboard with Cherry MX switches',
        category: 'Accessories',
        price: 159,
        rating: 4.6,
        brand: 'Corsair',
        stock: 40,
        image: 'https://via.placeholder.com/300x200?text=Corsair+K70'
      },
      {
        name: 'Apple MacBook Pro 14"',
        description: 'Apple M-series laptop with Liquid Retina XDR display',
        category: 'Laptops',
        price: 2499,
        rating: 4.9,
        brand: 'Apple',
        stock: 12,
        image: 'https://via.placeholder.com/300x200?text=MacBook+Pro+14'
      },
      {
        name: 'Dell Ultrasharp 27" Monitor',
        description: 'Color-accurate 27-inch monitor for creators',
        category: 'Accessories',
        price: 499,
        rating: 4.5,
        brand: 'Dell',
        stock: 35,
        image: 'https://via.placeholder.com/300x200?text=Dell+Ultrasharp+27'
      },
      {
        name: 'HP Pavilion Laptop 15"',
        description: 'Everyday laptop with Intel Core i5 and 8GB RAM',
        category: 'Laptops',
        price: 699,
        rating: 4.1,
        brand: 'HP',
        stock: 45,
        image: 'https://via.placeholder.com/300x200?text=HP+Pavilion+15'
      },
      {
        name: 'Lenovo Legion Tower',
        description: 'Gaming desktop with RTX graphics and ample storage',
        category: 'Desktops',
        price: 1499,
        rating: 4.3,
        brand: 'Lenovo',
        stock: 22,
        image: 'https://via.placeholder.com/300x200?text=Lenovo+Legion+Tower'
      },
      {
        name: 'ASUS ProArt Monitor 32"',
        description: 'Professional monitor with excellent color accuracy',
        category: 'Accessories',
        price: 899,
        rating: 4.7,
        brand: 'ASUS',
        stock: 14,
        image: 'https://via.placeholder.com/300x200?text=ASUS+ProArt+32'
      },
      {
        name: 'MSI Stealth 15',
        description: 'Sleek gaming laptop with RTX 4060 and 144Hz display',
        category: 'Laptops',
        price: 1699,
        rating: 4.5,
        brand: 'MSI',
        stock: 16,
        image: 'https://via.placeholder.com/300x200?text=MSI+Stealth+15'
      },
      {
        name: 'Corsair HS70 Wireless Headset',
        description: 'Comfortable wireless gaming headset with surround sound',
        category: 'Accessories',
        price: 129,
        rating: 4.2,
        brand: 'Corsair',
        stock: 30,
        image: 'https://via.placeholder.com/300x200?text=Corsair+HS70'
      }
    ];

    const created = await Product.insertMany(sample);

    for (const p of created) {
      await esClient.index({
        index: 'products',
        id: p._id.toString(),
        refresh: 'true',
        body: {
          name: p.name,
          name_suggest: p.name,
          description: p.description,
          category: p.category,
          brand: p.brand,
          price: p.price,
          rating: p.rating,
          stock: p.stock,
          image: p.image,
          createdAt: p.createdAt
        }
      });
    }

    // eslint-disable-next-line no-console
    console.log(`Seeded ${created.length} products.`);
    process.exit(0);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Seed failed', err);
    process.exit(1);
  }
}

run();


