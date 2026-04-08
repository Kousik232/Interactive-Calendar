import React from 'react';
import './NotesSection.css';

const NotesSection = ({ notes, onNotesChange }) => {
  return (
    <div className="notes-container">
      <h3 className="notes-title">Notes</h3>
      <div className="notes-input-wrapper">
        <textarea
          className="notes-textarea"
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Jot down memos here..."
          spellCheck={false}
        />
      </div>
    </div>
  );
};

export default NotesSection;
