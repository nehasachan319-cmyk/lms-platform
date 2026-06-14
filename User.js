const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'Student' },
  enrolledCourses: [{ type: Number }], // Storing course IDs from the frontend for now
  quizResults: [
    {
      topic: String,
      score: Number,
      date: { type: Date, default: Date.now }
    }
  ],
  progress: {
    type: Map,
    of: Number,
    default: {}
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
