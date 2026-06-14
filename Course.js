const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  courseId: { type: Number, required: true, unique: true },
  icon: String,
  color: String,
  cat: String,
  title: String,
  lessons: Number,
  hours: Number,
  rating: String,
  price: String,
  badge: String
});

module.exports = mongoose.model('Course', CourseSchema);
