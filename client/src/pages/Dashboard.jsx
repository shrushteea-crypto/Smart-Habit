import { useState } from 'react';
import { Flame, Target, CheckCircle2, Plus, Trash2, Zap } from 'lucide-react';
import useHabitStore from '../store/useHabitStore';
import AddHabitModal from '../components/AddHabitModal';

const Dashboard = () => {
  const { habits, toggleHabit, deleteHabit, reminders } = useHabitStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = {
    doneToday: habits.filter(h => h.isCompletedToday).length,
    total: habits.length,
    percentage: habits.length > 0 ? Math.round((habits.filter(h => h.isCompletedToday).length / habits.length) * 100) : 0,
    topStreak: Math.max(0, ...habits.map(h => h.currentStreak)),
    bestEver: Math.max(0, ...habits.map(h => h.longestStreak))
  };

  return (
    <div className="container fade-in">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Your Journey</h1>
          <p style={{ color: 'var(--text-secondary)' }}>You have {reminders.length} habits pending today.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="glass-card" 
          style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent)', color: 'white', border: 'none' }}
        >
          <Plus size={20} /> Add Habit
        </button>
      </header>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
              <CheckCircle2 size={24} />
            </div>
            <span style={{ color: 'var(--text-secondary)' }}>Done Today</span>
          </div>
          <h2 style={{ fontSize: '2rem' }}>{stats.doneToday} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>/ {stats.total}</span></h2>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent)' }}>
              <Target size={24} />
            </div>
            <span style={{ color: 'var(--text-secondary)' }}>Daily Success</span>
          </div>
          <h2 style={{ fontSize: '2rem' }}>{stats.percentage}%</h2>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--grace)' }}>
              <Flame size={24} />
            </div>
            <span style={{ color: 'var(--text-secondary)' }}>Top Streak</span>
          </div>
          <h2 style={{ fontSize: '2rem' }}>{stats.topStreak} 🔥</h2>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>
              <Zap size={24} />
            </div>
            <span style={{ color: 'var(--text-secondary)' }}>Personal Best</span>
          </div>
          <h2 style={{ fontSize: '2rem' }}>{stats.bestEver}</h2>
        </div>
      </div>

      {/* Habit List */}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {habits.map((habit) => (
          <div key={habit._id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ fontSize: '2rem', padding: '1rem', borderRadius: '20px', background: `${habit.color}15`, color: habit.color, minWidth: '80px', textAlign: 'center' }}>
              {habit.emoji}
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>{habit.name}</h3>
                {habit.isGracePossible && !habit.isCompletedToday && (
                  <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '100px', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--grace)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                    Grace Available
                  </span>
                )}
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${Math.min(100, (habit.currentStreak / habit.goal) * 100)}%`, 
                    height: '100%', 
                    background: habit.color,
                    boxShadow: `0 0 10px ${habit.color}50`
                  }} />
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', minWidth: '100px' }}>
                  {habit.currentStreak} / {habit.goal} days
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={() => toggleHabit(habit._id, !habit.isCompletedToday)}
                className="glass-card"
                style={{ 
                  padding: '1rem', 
                  borderRadius: '100px', 
                  background: habit.isCompletedToday ? 'var(--success)' : 'transparent',
                  color: habit.isCompletedToday ? 'white' : 'var(--text-secondary)',
                  border: habit.isCompletedToday ? 'none' : '1px solid var(--border)'
                }}
              >
                <CheckCircle2 size={24} />
              </button>
              <button 
                onClick={() => deleteHabit(habit._id)}
                style={{ background: 'transparent', color: 'rgba(239, 68, 68, 0.5)', padding: '0.5rem' }}
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}

        {habits.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
            <p>No habits yet. Start by adding one!</p>
          </div>
        )}
      </div>

      {isModalOpen && <AddHabitModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default Dashboard;
