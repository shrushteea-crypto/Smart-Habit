import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import useHabitStore from '../store/useHabitStore';
import { Flame, AlertCircle } from 'lucide-react';

const Analytics = () => {
  const { habits, reminders } = useHabitStore();

  // Mock weekly data based on current habits
  // In a real app, we'd fetch this from a specialized endpoint
  const weeklyData = [
    { name: 'Mon', completion: 65 },
    { name: 'Tue', completion: 40 },
    { name: 'Wed', completion: 85 },
    { name: 'Thu', completion: 50 },
    { name: 'Fri', completion: 70 },
    { name: 'Sat', completion: 90 },
    { name: 'Sun', completion: 75 },
  ];

  const sortedByStreak = [...habits].sort((a, b) => b.currentStreak - a.currentStreak);

  return (
    <div className="container fade-in">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Analytics</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Deep dive into your performance patterns.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
        {/* Weekly Chart */}
        <div className="glass-card" style={{ padding: '2rem', gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '2rem' }}>Weekly Completion Rate (%)</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: 'white' }}
                />
                <Bar dataKey="completion" radius={[10, 10, 0, 0]}>
                  {weeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.completion > 70 ? '#10b981' : '#6366f1'} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Success Rates */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '2rem' }}>Habit Success (28-Day)</h3>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {habits.map(habit => (
              <div key={habit._id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span>{habit.emoji} {habit.name}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{habit.monthlySuccess}%</span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${habit.monthlySuccess}%`, height: '100%', background: habit.color }} />
                </div>
              </div>
            ))}
            {habits.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No data yet.</p>}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '2rem' }}>Streak Leaderboard</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {sortedByStreak.slice(0, 5).map((habit, index) => (
              <div key={habit._id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderRadius: '12px', background: index === 0 ? 'rgba(245, 158, 11, 0.05)' : 'transparent' }}>
                <span style={{ width: '24px', fontWeight: 'bold', color: index === 0 ? 'var(--grace)' : 'var(--text-secondary)' }}>#{index + 1}</span>
                <span style={{ fontSize: '1.2rem' }}>{habit.emoji}</span>
                <span style={{ flex: 1 }}>{habit.name}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '600' }}>
                  {habit.currentStreak} <Flame size={16} color="var(--grace)" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Reminders */}
        <div className="glass-card" style={{ padding: '2rem', gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <AlertCircle color="var(--danger)" />
            <h3>Pending for Today</h3>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {reminders.map(habit => (
              <div key={habit._id} style={{ padding: '0.75rem 1.25rem', borderRadius: '100px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.1)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{habit.emoji}</span>
                <span>{habit.name}</span>
              </div>
            ))}
            {reminders.length === 0 && habits.length > 0 && <p style={{ color: 'var(--success)' }}>All habits completed for today! Great job. ✨</p>}
            {habits.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>Add some habits to see reminders.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
