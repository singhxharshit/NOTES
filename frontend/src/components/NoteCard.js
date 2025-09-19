import React from 'react';
import './Note.css';

const NoteCard = ({ note, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="note-card">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <div className="note-actions">
          <button 
            onClick={() => onEdit(note)}
            className="edit-button"
            title="Edit note"
          >
            ✏️
          </button>
          <button 
            onClick={() => onDelete(note._id)}
            className="delete-button"
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <div className="note-description">
        {note.description}
      </div>
      
      <div className="note-footer">
        <small className="note-date">
          Created: {formatDate(note.createdAt)}
        </small>
        {note.updatedAt !== note.createdAt && (
          <small className="note-date">
            Updated: {formatDate(note.updatedAt)}
          </small>
        )}
      </div>
    </div>
  );
};

export default NoteCard;