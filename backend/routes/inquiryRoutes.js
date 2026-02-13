import express from 'express';
import {
  createInquiry,
 
} from '../controllers/inquiryController.js';

const router = express.Router();

// Public routes
router.post('/', createInquiry);



export default router;