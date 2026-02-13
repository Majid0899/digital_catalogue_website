import express from 'express';
import {
  getAllCategories,
  getCategoryBySlug,
} from '../controllers/categoryController.js';

const router = express.Router();

// Public routes
router.get('/', getAllCategories);
router.get('/:slug', getCategoryBySlug);



export default router;