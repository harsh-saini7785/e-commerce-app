import { Router } from 'express';
import { getProducts, getProductById, createProduct } from '../controllers/product.controller';
import { verifyJWT } from '../middleware/auth.middleware';

const router = Router();

router.route('/').get(getProducts).post(verifyJWT, createProduct);
router.route('/:id').get(getProductById);

export default router;
