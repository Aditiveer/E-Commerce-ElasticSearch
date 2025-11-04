import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce',
  elasticHost: process.env.ELASTICSEARCH_HOST || 'http://localhost:9200',
  nodeEnv: process.env.NODE_ENV || 'development'
};


