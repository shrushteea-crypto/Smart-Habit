const mongoose = require('mongoose');

const HabitLogSchema = new mongoose.Schema({
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true
  },
  userId: {
    type: String,
    required: true,
    default: 'default-user'
  },
  date: {
    type: String, // YYYY-MM-DD
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  isGrace: {
    type: Boolean,
    default: false
  }
});

// Ensure one log per habit per day
HabitLogSchema.index({ habitId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('HabitLog', HabitLogSchema);
