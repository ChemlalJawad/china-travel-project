import { useState } from 'react';
import { days, typeColors } from '../../../data/days';

const filters = [
  { id: 'all', label: 'Tout' },
  { id: 'beijing', label: 'Pekin' },
  { id: 'chongqing', label: 'Chongqing' },
  { id: 'zhangjiajie', label: 'Zhangjiajie' },
  { id: 'shanghai', label: 'Shanghai' },
];

export default function Itinerary() {
  const [filter, setFilter] = useState('all');
  const [expandedDays, setExpandedDays] = useState({});

  const filteredDays = filter === 'all'
    ? days
    : days.filter(d => d.city === filter);

  const toggleDay = (id) => {
    setExpandedDays(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <>
      <div className="itinerary-filter">
        {filters.map(f => (
          <button
            key={f.id}
            className={`filter-btn ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="days-list">
        {filteredDays.map(day => (
          <DayCard
            key={day.id}
            day={day}
            expanded={expandedDays[day.id]}
            onToggle={() => toggleDay(day.id)}
          />
        ))}
      </div>
    </>
  );
}

function DayCard({ day, expanded, onToggle }) {
  return (
    <div className="day-card" data-city={day.city}>
      <div className="day-header" onClick={onToggle}>
        <div className="day-num" style={{ background: day.color }}>
          J{day.id}
        </div>
        <div className="day-info">
          <div className="day-title">{day.title}</div>
          <div className="day-date">
            {day.date} - {day.city.charAt(0).toUpperCase() + day.city.slice(1)}
          </div>
        </div>
        <div
          className="day-arrow"
          style={{
            transform: expanded ? 'rotate(90deg)' : 'none',
            transition: 'transform 0.2s'
          }}
        >
          &rsaquo;
        </div>
      </div>

      <div className={`day-expanded ${expanded ? 'open' : ''}`}>
        <div className="event-list">
          {day.events.map((event, i) => (
            <EventItem
              key={i}
              event={event}
              isLast={i === day.events.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function EventItem({ event, isLast }) {
  const color = typeColors[event.type] || '#999';

  return (
    <div className="event-item">
      <div className="event-time">{event.time}</div>
      <div className="event-dot-col">
        <div className="event-dot" style={{ background: color }} />
        {!isLast && <div className="event-line" />}
      </div>
      <div className="event-content">
        <div className="event-name">{event.name}</div>
        <div className="event-note">{event.note}</div>
        {event.type === 'halal' && (
          <span className="event-badge badge-halal">Halal</span>
        )}
        {event.type === 'market' && (
          <span className="event-badge badge-market">Marche</span>
        )}
        {event.type === 'night' && (
          <span className="event-badge badge-night">Nocturne</span>
        )}
      </div>
    </div>
  );
}
