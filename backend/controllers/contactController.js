import Contact from '../models/Contact.js';

// Create contact message
export const createContact = async (req, res) => {
  try {
    const contactData = {
      ...req.body,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    };

    const contact = await Contact.create(contactData);

    res.status(201).json({
      status: 'success',
      message: 'Thank you for contacting us. We will get back to you soon.',
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

