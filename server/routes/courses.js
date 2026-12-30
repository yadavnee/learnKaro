const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// GET /api/courses – Get all courses (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { category, level, search, sort } = req.query;
    const filter = { isPublished: true };

    if (category && category !== 'all') filter.category = category;
    if (level) filter.level = level;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'instructor.name': { $regex: search, $options: 'i' } },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price-low') sortOption = { 'price.current': 1 };
    if (sort === 'price-high') sortOption = { 'price.current': -1 };
    if (sort === 'rating') sortOption = { 'rating.average': -1 };
    if (sort === 'popular') sortOption = { enrolledStudents: -1 };

    const courses = await Course.find(filter).sort(sortOption);
    res.json({ count: courses.length, courses });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ message: 'Failed to fetch courses.' });
  }
});

// GET /api/courses/:slug – Get single course
router.get('/:slug', async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug });
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch course.' });
  }
});

// POST /api/courses – Create a course (admin only in production)
router.post('/', async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ message: 'Failed to create course.' });
  }
});

module.exports = router;
