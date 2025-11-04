# E-commerce Elasticsearch

Production-ready e-commerce web application with Elasticsearch-powered search.

## Stack
- Backend: Node.js, Express.js, MongoDB (Mongoose), Elasticsearch 7.14
- Frontend: React 18 + Vite, Context API, Axios
- Infra: Docker Compose (MongoDB, Elasticsearch)

## Prerequisites
- Node.js 18+
- Docker + Docker Compose

## Project Structure
```
ecommerce-elasticsearch/
├── docker-compose.yml
├── README.md
├── .gitignore
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── scripts/
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## Quick Start

1) Start infrastructure (MongoDB + Elasticsearch):
```bash
docker compose up -d
```

2) Backend setup:
```bash
cd backend
npm install
cp .env.example .env || echo "PORT=5000\nMONGODB_URI=mongodb://localhost:27017/ecommerce\nELASTICSEARCH_HOST=http://localhost:9200\nNODE_ENV=development" > .env
npm run dev
```

3) Seed sample data:
```bash
node scripts/seed.js
```

4) Frontend setup:
```bash
cd ../frontend
npm install
npm run dev
```

Open the frontend dev server URL it prints (typically `http://localhost:5173`).

## Environment
Backend `.env` variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
ELASTICSEARCH_HOST=http://localhost:9200
NODE_ENV=development
```

## Scripts
- Backend:
  - `npm run dev` - start backend with nodemon
  - `npm start` - start backend production
  - `node scripts/seed.js` - seed data
- Frontend:
  - `npm run dev` - start vite dev server
  - `npm run build` - build production
  - `npm run preview` - preview production build

## Health Check
- Backend: `GET /health`
- Elasticsearch: `http://localhost:9200` (Docker)
- MongoDB: `mongodb://localhost:27017`

## Notes
- Elasticsearch index `products` is created with mappings/analyzers at startup if missing.
- Seed script clears Mongo and ES index, then loads 10-15 sample products.


