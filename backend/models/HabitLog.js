const mongoose = require('mongoose');

const habitLogSchema = new mongoose.Schema({
  habitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit' },
  date: String, 
  status: { type: Boolean, default: false }
});

module.exports = mongoose.model('HabitLog', habitLogSchema);
