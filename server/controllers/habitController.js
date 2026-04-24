const Habit = require('../models/Habit');
const HabitLog = require('../models/HabitLog');
const { format, subDays, isSameDay, parseISO, differenceInDays } = require('date-fns');

// Helper to calculate streak for a habit
const calculateStats = async (habitId) => {
  const logs = await HabitLog.find({ habitId }).sort({ date: -1 });
  const logsMap = new Map(logs.map(log => [log.date, log]));
  
  const today = format(new Date(), 'yyyy-MM-dd');
  let currentStreak = 0;
  let checkDate = new Date();
  let graceUsedInLast7Days = false;
  
  // Check last 7 days for grace usage
  for (let i = 0; i < 7; i++) {
    const d = format(subDays(new Date(), i), 'yyyy-MM-dd');
    if (logsMap.get(d)?.isGrace) graceUsedInLast7Days = true;
  }

  // Calculate current streak
  let tempDate = new Date();
  while (true) {
    const dateStr = format(tempDate, 'yyyy-MM-dd');
    const log = logsMap.get(dateStr);

    if (log && log.completed) {
      currentStreak++;
    } else if (log && log.isGrace) {
      currentStreak++;
    } else {
      // Not completed. Check if it's today (ignore today if not done yet for streak continuation from yesterday)
      if (dateStr === today) {
         // If today is not done, streak depends on yesterday
      } else {
        // Check for grace day possibility
        // Logic: if streak >= 3 and yesterday missed, and no grace in last 7 days
        // This is complex to calculate "on the fly" backwards without knowing if we *applied* grace.
        // For simplicity, we'll store isGrace in the log when the user logs TODAY after missing yesterday.
        break; 
      }
    }
    tempDate = subDays(tempDate, 1);
    if (currentStreak > 1000) break; // Safety
  }

  // Success Rates
  const last28Days = Array.from({ length: 28 }, (_, i) => format(subDays(new Date(), i), 'yyyy-MM-dd'));
  const last7Days = last28Days.slice(0, 7);
  
  const completed28 = last28Days.filter(d => logsMap.get(d)?.completed || logsMap.get(d)?.isGrace).length;
  const completed7 = last7Days.filter(d => logsMap.get(d)?.completed || logsMap.get(d)?.isGrace).length;

  return {
    currentStreak,
    weeklySuccess: Math.round((completed7 / 7) * 100),
    monthlySuccess: Math.round((completed28 / 28) * 100),
    isGracePossible: currentStreak >= 3 && !graceUsedInLast7Days
  };
};

const createHabit = async (req, res) => {
  const habit = await Habit.create(req.body);
  res.status(201).json(habit);
};

const getHabits = async (req, res) => {
  const habits = await Habit.find({ userId: 'default-user' });
  const habitsWithStats = await Promise.all(habits.map(async (habit) => {
    const stats = await calculateStats(habit._id);
    const todayLog = await HabitLog.findOne({ habitId: habit._id, date: format(new Date(), 'yyyy-MM-dd') });
    return { 
      ...habit._doc, 
      ...stats, 
      isCompletedToday: !!(todayLog?.completed || todayLog?.isGrace) 
    };
  }));
  res.status(200).json(habitsWithStats);
};

const deleteHabit = async (req, res) => {
  await Habit.findByIdAndDelete(req.params.id);
  await HabitLog.deleteMany({ habitId: req.params.id });
  res.status(200).json({ msg: 'Habit deleted' });
};

const logHabit = async (req, res) => {
  const { id } = req.params;
  const { date, completed } = req.body; // date in YYYY-MM-DD
  
  let log = await HabitLog.findOne({ habitId: id, date });
  
  if (log) {
    log.completed = completed;
    log.isGrace = false; // Reset grace if toggled
    await log.save();
  } else {
    // Check for Grace Day condition
    // If completing today, and yesterday was missed, and current streak (up to the day before yesterday) >= 3
    let isGrace = false;
    if (completed) {
      const yesterday = format(subDays(parseISO(date), 1), 'yyyy-MM-dd');
      const yesterdayLog = await HabitLog.findOne({ habitId: id, date: yesterday });
      
      if (!yesterdayLog || (!yesterdayLog.completed && !yesterdayLog.isGrace)) {
        // Yesterday missed. Check streak up to day before yesterday.
        const stats = await calculateStats(id);
        // We only allow 1 grace day per 7-day window. 
        // stats.isGracePossible checks streak >= 3 and last 7 days.
        if (stats.isGracePossible) {
          // Apply grace to yesterday
          await HabitLog.create({
            habitId: id,
            userId: 'default-user',
            date: yesterday,
            completed: false,
            isGrace: true
          });
        }
      }
    }
    
    log = await HabitLog.create({ habitId: id, userId: 'default-user', date, completed });
  }

  // Update longest streak if current is higher
  const habit = await Habit.findById(id);
  const stats = await calculateStats(id);
  if (stats.currentStreak > habit.longestStreak) {
    habit.longestStreak = stats.currentStreak;
    await habit.save();
  }

  res.status(200).json(log);
};

const getHabitLogs = async (req, res) => {
  const { id } = req.params;
  const startDate = format(subDays(new Date(), 28), 'yyyy-MM-dd');
  const logs = await HabitLog.find({ 
    habitId: id, 
    date: { $gte: startDate } 
  }).sort({ date: 1 });
  res.status(200).json(logs);
};

module.exports = {
  createHabit,
  getHabits,
  deleteHabit,
  logHabit,
  getHabitLogs
};
