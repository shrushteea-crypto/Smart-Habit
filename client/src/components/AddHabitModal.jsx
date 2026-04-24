import { useState } from 'react';
import { X } from 'lucide-react';
import useHabitStore from '../store/useHabitStore';

const EMOJIS = ['✨', '💪', '💧', '🥗', '🧘', '📚', '🏃', '🌙', '🧠', '🍎', '🔋', '🎸'];
const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#06b6d4'];

const AddHabitModal = ({ onClose }) => {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [color, setColor] = useState(COLORS[0]);
  const [goal, setGoal] = useState(30);
  const addHabit = useHabitStore((state) => state.addHabit);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    addHabit({ name, emoji, color, goal });
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div className="glass-card fade-in" style={{ width: '100%', maxWidth: '480px', padding: '2rem', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', color: 'var(--text-secondary)' }}>
          <X size={24} />
        </button>
        
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.75rem' }}>New Habit</h2>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Habit Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Morning Meditation"
              style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', fontFamily: 'inherit' }}
              autoFocus
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Goal (Days)</label>
            <input 
              type="number" 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', color: 'white', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Choose Emoji</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {EMOJIS.map(e => (
                <button 
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  style={{ fontSize: '1.5rem', padding: '0.5rem', borderRadius: '12px', background: emoji === e ? 'rgba(255,255,255,0.1)' : 'transparent', border: emoji === e ? '1px solid var(--accent)' : '1px solid transparent' }}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Accent Color</label>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {COLORS.map(c => (
                <button 
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  style={{ width: '32px', height: '32px', borderRadius: '50%', background: c, border: color === c ? '3px solid white' : 'none' }}
                />
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="glass-card"
            style={{ width: '100%', padding: '1rem', background: 'var(--accent)', color: 'white', fontWeight: '600' }}
          >
            Create Habit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddHabitModal;
