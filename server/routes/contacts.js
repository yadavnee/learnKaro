const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

// POST /api/contacts – Submit a contact form
router.post('/', async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json({ message: 'Message received! We\'ll get back to you soon.', contact });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ message: 'Failed to submit. Please try again.' });
  }
});

// GET /api/contacts – Get all contacts (admin)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ count: contacts.length, contacts });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch contacts.' });
  }
});

module.exports = router;
