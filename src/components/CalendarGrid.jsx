import React from 'react';
import { format, isSameDay } from 'date-fns';
import { getCalendarDays, checkIsSameMonth, isDayBetween } from '../utils/dateHelpers';
import './CalendarGrid.css';

const CalendarGrid = ({ currentMonth, startDate, endDate, onDateClick }) => {
  const days = getCalendarDays(currentMonth);
  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  return (
    <div className="calendar-grid-container">
      <div className="weekdays-grid">
        {weekDays.map((day, index) => (
          <div 
            key={day} 
            className={`weekday-header ${index >= 5 ? 'weekend' : ''}`}
          >
            {day}
          </div>
        ))}
      </div>
      
      <div className="days-grid">
        {days.map((day, index) => {
          const isCurrentMonth = checkIsSameMonth(day, currentMonth);
          const isStart = startDate && isSameDay(day, startDate);
          const isEnd = endDate && isSameDay(day, endDate);
          const isBetween = isDayBetween(day, startDate, endDate);
          const isWeekend = (index % 7) >= 5;

          let dayClasses = ['day-cell'];
          if (!isCurrentMonth) dayClasses.push('other-month');
          if (isWeekend && isCurrentMonth) dayClasses.push('weekend-day');
          if (isStart) dayClasses.push('selected-start');
          if (isEnd) dayClasses.push('selected-end');
          if (isBetween) dayClasses.push('selected-between');
          if ((isStart || isEnd) && !isBetween) dayClasses.push('selected');

          return (
            <div 
              key={day.toISOString()} 
              className={dayClasses.join(' ')}
              onClick={() => onDateClick(day)}
            >
              <div className="day-number">{format(day, 'd')}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
