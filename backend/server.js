import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { env } from './config/env.js';
import { connectMongo } from './config/database.js';
import { ensureProductsIndex } from './config/elasticsearch.js';
import searchRoutes from './routes/searchRoutes.js';
import productRoutes from './routes/productRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

async function bootstrap() {
  await connectMongo();
  await ensureProductsIndex();

  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api', searchRoutes);
  app.use('/api', productRoutes);

  app.use(notFound);
  app.use(errorHandler);

  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${env.port}`);
  });
}

bootstrap();


