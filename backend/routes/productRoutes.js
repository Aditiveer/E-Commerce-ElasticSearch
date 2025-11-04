import { Router } from 'express';
import { getAll, getById, create, update, remove } from '../controllers/productController.js';
import { validateProduct } from '../middleware/validation.js';

const router = Router();

router.get('/products', getAll);
router.get('/products/:id', getById);
router.post('/products', validateProduct, create); // admin check placeholder
router.put('/products/:id', validateProduct, update); // admin check placeholder
router.delete('/products/:id', remove); // admin check placeholder

export default router;


