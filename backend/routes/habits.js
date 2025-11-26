const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Habit = require('../models/Habit');
const HabitLog = require('../models/HabitLog');

// Create habit
router.post('/', auth, async (req, res) => {
  const { title, frequency } = req.body;

  const habit = await Habit.create({
    userId: req.user.id,
    title,
    frequency
  });

  res.json(habit);
});

// Get all habits for user
router.get('/', auth, async (req, res) => {
  const habits = await Habit.find({ userId: req.user.id });
  res.json(habits);
});

// Delete habit
router.delete('/:id', auth, async (req, res) => {
  await Habit.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Habit deleted' });
});

// Mark habit as done/not done
router.post('/log', auth, async (req, res) => {
  const { habitId, date, status } = req.body;

  let log = await HabitLog.findOne({ habitId, date });

  if (!log) {
    log = await HabitLog.create({ habitId, date, status });
  } else {
    log.status = status;
    await log.save();
  }

  res.json(log);
});

module.exports = router;
