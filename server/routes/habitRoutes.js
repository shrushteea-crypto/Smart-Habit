const express = require('express');
const router = express.Router();
const {
  createHabit,
  getHabits,
  deleteHabit,
  logHabit,
  getHabitLogs
} = require('../controllers/habitController');

router.route('/').get(getHabits).post(createHabit);
router.route('/:id').delete(deleteHabit);
router.route('/:id/log').post(logHabit);
router.route('/:id/logs').get(getHabitLogs);

module.exports = router;
