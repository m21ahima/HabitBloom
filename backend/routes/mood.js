const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Mood = require('../models/Mood');

// Log mood
router.post('/', auth, async (req, res) => {
  const { moodType, date } = req.body;

  let mood = await Mood.findOne({ userId: req.user.id, date });

  if (!mood) {
    mood = await Mood.create({ userId: req.user.id, moodType, date });
  } else {
    mood.moodType = moodType;
    await mood.save();
  }

  res.json(mood);
});

// Get latest mood
router.get('/latest', auth, async (req, res) => {
  const latest = await Mood.find({ userId: req.user.id })
    .sort({ date: -1 })
    .limit(1);

  res.json(latest[0] || null);
});

module.exports = router;
