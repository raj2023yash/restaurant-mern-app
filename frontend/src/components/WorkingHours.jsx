import React from 'react';
import { Clock } from 'lucide-react';

export default function WorkingHours() {
  const schedule = [
    { day: 'MONDAY', status: 'CLOSED', isClosed: true },
    { day: 'TUESDAY', open: '11', close: '22', isClosed: false },
    { day: 'WEDNESDAY', open: '11', close: '22', isClosed: false },
    { day: 'THURSDAY', open: '11', close: '22', isClosed: false },
    { day: 'FRIDAY', open: '11', close: '22', isClosed: false },
    { day: 'SATURDAY', open: '11', close: '22', isClosed: false },
    { day: 'SUNDAY', open: '12', close: '20', isClosed: false }
  ];

  // Helper to determine if restaurant is open right now
  const now = new Date();
  const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  const currentDayName = dayNames[now.getDay()];
  const currentHour = now.getHours();
  const todaySchedule = schedule.find(s => s.day === currentDayName);
  const isOpenNow = todaySchedule && !todaySchedule.isClosed &&
                    currentHour >= parseInt(todaySchedule.open) &&
                    currentHour < parseInt(todaySchedule.close);

  return (
    <section className="hours-section" id="hours-section">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 8,
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Clock size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)' }}>Our Hours</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Visit our cozy restaurant or order online during service hours</p>
          </div>
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 14px',
          borderRadius: 20,
          background: isOpenNow ? '#ecfdf5' : '#fef2f2',
          border: `1px solid ${isOpenNow ? '#a7f3d0' : '#fecaca'}`,
          fontSize: '0.85rem',
          fontWeight: 600,
          color: isOpenNow ? '#065f46' : '#991b1b'
        }}>
          <span style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: isOpenNow ? '#10b981' : '#ef4444'
          }} />
          {isOpenNow ? 'Open Now for Dining & Takeout' : 'Currently Closed (Accepting Advance Orders)'}
        </div>
      </div>

      {/* Days Grid - Matches screenshot layout exactly */}
      <div className="hours-table">
        {schedule.map((item) => (
          <div 
            key={item.day} 
            className="hours-day-card"
            style={{
              borderColor: item.day === currentDayName ? 'var(--primary)' : 'var(--border-color)',
              background: item.day === currentDayName ? '#f0f9ff' : '#f8fafc'
            }}
          >
            <div className="hours-day-name">
              {item.day}
              {item.day === currentDayName && (
                <div style={{ fontSize: '0.68rem', color: 'var(--primary)', fontWeight: 700 }}>Today</div>
              )}
            </div>

            {item.isClosed ? (
              <div className="hours-time closed">CLOSED</div>
            ) : (
              <div className="hours-time">
                <div>Open: {item.open}</div>
                <div style={{ marginTop: 4 }}>Closed: {item.close}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
