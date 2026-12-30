const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  description: {
    type: String,
    required: true,
  },
  shortDescription: String,
  instructor: {
    name: { type: String, required: true },
    bio: String,
    avatar: String,
    designation: String,
  },
  category: {
    type: String,
    required: true,
    enum: ['webdev', 'datascience', 'design', 'mobile', 'cloud', 'marketing'],
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner',
  },
  language: {
    type: String,
    default: 'Hindi + English',
  },
  price: {
    current: { type: Number, required: true },
    original: { type: Number, required: true },
  },
  thumbnail: String,
  duration: String,
  lectures: { type: Number, default: 0 },
  rating: {
    average: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0 },
  },
  badge: {
    type: String,
    enum: ['Bestseller', 'Popular', 'New', 'Trending', 'Hot', ''],
    default: '',
  },
  curriculum: [{
    moduleTitle: String,
    lessons: [{
      title: String,
      duration: String,
      isFree: { type: Boolean, default: false },
    }],
  }],
  features: [String],
  enrolledStudents: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true },
}, {
  timestamps: true,
});

// Generate slug from title
courseSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

module.exports = mongoose.model('Course', courseSchema);
