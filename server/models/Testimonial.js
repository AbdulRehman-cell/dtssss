const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    names: {
      type: String,
      required: [true, 'Names are required'],
      trim: true,
      maxlength: [120, 'Names must be under 120 characters'],
    },
    story: {
      type: String,
      required: [true, 'Story is required'],
      trim: true,
      maxlength: [2000, 'Story must be under 2000 characters'],
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    photoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating must be at most 5'],
      default: 5,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);