const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');

// GET / - list all testimonials
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json(testimonials);
  } catch (err) {
    res.status(500).json({ error: 'Server error while fetching testimonials.' });
  }
});

// GET /:id - get single testimonial
router.get('/:id', async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(200).json(testimonial);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(500).json({ error: 'Server error while fetching testimonial.' });
  }
});

// POST / - create testimonial
router.post('/', async (req, res) => {
  try {
    const { names, story, location, photoUrl, rating, featured } = req.body;

    if (!names || typeof names !== 'string' || !names.trim()) {
      return res.status(400).json({ error: 'Names field is required.' });
    }
    if (!story || typeof story !== 'string' || !story.trim()) {
      return res.status(400).json({ error: 'Story field is required.' });
    }

    if (rating !== undefined && rating !== null && rating !== '') {
      const numRating = Number(rating);
      if (Number.isNaN(numRating) || numRating < 0 || numRating > 5) {
        return res.status(400).json({ error: 'Rating must be a number between 0 and 5.' });
      }
    }

    const testimonial = new Testimonial({
      names: names.trim(),
      story: story.trim(),
      location: typeof location === 'string' ? location.trim() : '',
      photoUrl: typeof photoUrl === 'string' ? photoUrl.trim() : '',
      rating: rating !== undefined && rating !== null && rating !== '' ? Number(rating) : 5,
      featured: typeof featured === 'boolean' ? featured : false,
    });

    const saved = await testimonial.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Server error while creating testimonial.' });
  }
});

// PUT /:id - update testimonial
router.put('/:id', async (req, res) => {
  try {
    const { names, story, location, photoUrl, rating, featured } = req.body;

    if (names !== undefined && (typeof names !== 'string' || !names.trim())) {
      return res.status(400).json({ error: 'Names field cannot be empty.' });
    }
    if (story !== undefined && (typeof story !== 'string' || !story.trim())) {
      return res.status(400).json({ error: 'Story field cannot be empty.' });
    }
    if (rating !== undefined && rating !== null && rating !== '') {
      const numRating = Number(rating);
      if (Number.isNaN(numRating) || numRating < 0 || numRating > 5) {
        return res.status(400).json({ error: 'Rating must be a number between 0 and 5.' });
      }
    }

    const updateData = {};
    if (names !== undefined) updateData.names = names.trim();
    if (story !== undefined) updateData.story = story.trim();
    if (location !== undefined) updateData.location = typeof location === 'string' ? location.trim() : '';
    if (photoUrl !== undefined) updateData.photoUrl = typeof photoUrl === 'string' ? photoUrl.trim() : '';
    if (rating !== undefined) updateData.rating = rating === null || rating === '' ? undefined : Number(rating);
    if (featured !== undefined) updateData.featured = Boolean(featured);

    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }

    res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Server error while updating testimonial.' });
  }
});

// DELETE /:id - remove testimonial
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(200).json({ message: 'Testimonial deleted successfully.', testimonial: deleted });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(500).json({ error: 'Server error while deleting testimonial.' });
  }
});

module.exports = router;