import React from 'react';
import { format } from 'date-fns';
import './HeroImage.css';

const HeroImage = ({ currentMonth }) => {
  return (
    <div className="hero-container">
      <img 
        src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200&auto=format&fit=crop" 
        alt="Mountain landscape" 
        className="hero-img"
      />
      <div className="hero-overlay">
        <div className="date-banner">
          <div className="year-text">{format(currentMonth, 'yyyy')}</div>
          <div className="month-text">{format(currentMonth, 'MMMM')}</div>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;
