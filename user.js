const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Course = require('../models/Course');

// @route   GET api/user/me
// @desc    Get current user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/user/enroll/:courseId
// @desc    Enroll in a course
router.post('/enroll/:courseId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const courseId = parseInt(req.params.courseId);

    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      user.progress.set(courseId.toString(), 0);
      await user.save();
    }
    res.json(user.enrolledCourses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/user/quiz
// @desc    Save quiz result
router.post('/quiz', auth, async (req, res) => {
  const { topic, score } = req.body;
  try {
    const user = await User.findById(req.user.id);
    user.quizResults.push({ topic, score });
    await user.save();
    res.json(user.quizResults);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
