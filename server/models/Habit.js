const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    default: 'default-user'
  },
  name: {
    type: String,
    required: [true, 'Please provide habit name'],
    trim: true
  },
  emoji: {
    type: String,
    default: '✨'
  },
  color: {
    type: String,
    default: '#4F46E5'
  },
  goal: {
    type: Number,
    required: [true, 'Please provide a goal (days)'],
    default: 30
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  longestStreak: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Habit', HabitSchema);
