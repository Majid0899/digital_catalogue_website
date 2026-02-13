import Inquiry from '../models/Inquiry.js';
import Product from '../models/Product.js';

// Create inquiry
export const createInquiry = async (req, res) => {
  try {
    const inquiryData = {
      ...req.body,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    };

    const inquiry = await Inquiry.create(inquiryData);

    // If inquiry is for a product, increment product inquiry count
    if (inquiry.product) {
      await Product.findByIdAndUpdate(inquiry.product, {
        $inc: { inquiries: 1 }
      });
    }

    res.status(201).json({
      status: 'success',
      message: 'Your inquiry has been submitted successfully. We will contact you soon.',
      data: {
        id: inquiry._id,
        name: inquiry.name,
        email: inquiry.email
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};


