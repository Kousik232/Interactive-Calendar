import React, { useState, useEffect } from 'react';
import { addMonths, subMonths, isAfter, isBefore } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CalendarCard from './components/CalendarCard';
import HeroImage from './components/HeroImage';
import CalendarGrid from './components/CalendarGrid';
import NotesSection from './components/NotesSection';
import './App.css';

function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2022, 0, 1));
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('calendarNotes');
    return savedNotes || '';
  });

  useEffect(() => {
    localStorage.setItem('calendarNotes', notes);
  }, [notes]);

  const handleDateClick = (day) => {
    if (!startDate && !endDate) {
      setStartDate(day);
    } else if (startDate && !endDate) {
      if (isAfter(day, startDate)) {
        setEndDate(day);
      } else if (isBefore(day, startDate)) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setStartDate(null);
      }
    } else if (startDate && endDate) {
      setStartDate(day);
      setEndDate(null);
    }
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <div className="app-container">
      <div className="header-controls">
         <h1 className="app-title">Calendar Component</h1>
         <div className="month-nav">
           <button onClick={prevMonth} className="nav-btn" aria-label="Previous Month">
             <ChevronLeft size={24} />
           </button>
           <button onClick={nextMonth} className="nav-btn" aria-label="Next Month">
             <ChevronRight size={24} />
           </button>
         </div>
      </div>
      
      <main className="main-content">
        <CalendarCard>
          <HeroImage currentMonth={currentMonth} />
          <div className="calendar-body">
            <NotesSection notes={notes} onNotesChange={setNotes} />
            <CalendarGrid 
              currentMonth={currentMonth}
              startDate={startDate}
              endDate={endDate}
              onDateClick={handleDateClick}
            />
          </div>
        </CalendarCard>
        
        <div className="selection-status">
          <p>
            {startDate ? `Start: ${startDate.toLocaleDateString()}` : 'Select a start date'} 
            {' '} - {' '}
            {endDate ? `End: ${endDate.toLocaleDateString()}` : (startDate ? 'Select an end date' : '')}
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
