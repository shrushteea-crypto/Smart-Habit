import { useEffect, useState } from 'react';
import { format, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import api from '../api/api';
import useHabitStore from '../store/useHabitStore';

const CalendarView = () => {
  const { habits } = useHabitStore();
  const [habitLogs, setHabitLogs] = useState({});

  useEffect(() => {
    const fetchAllLogs = async () => {
      const logsData = {};
      for (const habit of habits) {
        try {
          const res = await api.get(`/habits/${habit._id}/logs`);
          logsData[habit._id] = res.data;
        } catch (err) {
          console.error(err);
        }
      }
      setHabitLogs(logsData);
    };

    if (habits.length > 0) fetchAllLogs();
  }, [habits]);

  const last28Days = Array.from({ length: 28 }, (_, i) => subDays(new Date(), 27 - i));
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className="container fade-in">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Visual History</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Your consistency over the last 28 days.</p>
      </header>

      <div style={{ display: 'grid', gap: '3rem' }}>
        {habits.map((habit) => {
          const logs = habitLogs[habit._id] || [];
          const logsMap = new Map(logs.map(l => [l.date, l]));

          return (
            <div key={habit._id} className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{habit.emoji}</span>
                <h3 style={{ fontSize: '1.5rem' }}>{habit.name}</h3>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: habit.color }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Done</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--grace)' }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Grace</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1rem' }}>
                {/* Labels */}
                {days.map(d => (
                  <div key={d} style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                    {d}
                  </div>
                ))}
                
                {/* Grid */}
                {last28Days.map((date) => {
                  const dateStr = format(date, 'yyyy-MM-dd');
                  const log = logsMap.get(dateStr);
                  const isToday = isSameDay(date, new Date());
                  
                  let bg = 'rgba(255,255,255,0.03)';
                  if (log?.completed) bg = habit.color;
                  if (log?.isGrace) bg = 'var(--grace)';

                  return (
                    <div 
                      key={dateStr}
                      style={{ 
                        aspectRatio: '1',
                        background: bg,
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        border: isToday ? `2px solid ${habit.color}` : '1px solid var(--glass-border)',
                        color: log?.completed || log?.isGrace ? 'white' : 'var(--text-secondary)',
                        position: 'relative'
                      }}
                      title={dateStr}
                    >
                      {format(date, 'd')}
                      {isToday && (
                         <div style={{ position: 'absolute', top: '-10px', fontSize: '0.6rem', background: habit.color, color: 'white', padding: '1px 4px', borderRadius: '4px' }}>
                           Today
                         </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;
