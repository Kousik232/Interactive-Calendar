import React from 'react';
import './CalendarCard.css';

const CalendarCard = ({ children }) => {
  return (
    <div className="calendar-card-container">
      <div className="spiral-binding">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="coil"></div>
        ))}
      </div>
      <div className="calendar-card">
        {children}
      </div>
    </div>
  );
};

export default CalendarCard;
