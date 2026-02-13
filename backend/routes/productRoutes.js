import express from 'express';
import {
  getAllProducts,
  getProductBySlug,
  getFeaturedProducts,
  getRelatedProducts,
  searchProducts,
  
} from '../controllers/productController.js';

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/featured', getFeaturedProducts);
router.get('/search', searchProducts);
router.get('/:slug', getProductBySlug);
router.get('/:slug/related', getRelatedProducts);



export default router;