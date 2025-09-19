import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/notes');
      setNotes(response.data);
      setError('');
    } catch (error) {
      setError('Failed to fetch notes');
      console.error('Fetch notes error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNote = async (noteData) => {
    try {
      const response = await axios.post('http://localhost:5000/api/notes', noteData);
      setNotes([response.data, ...notes]);
      setShowForm(false);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to create note' 
      };
    }
  };

  const handleUpdateNote = async (noteId, noteData) => {
    try {
      const response = await axios.put(`http://localhost:5000/api/notes/${noteId}`, noteData);
      setNotes(notes.map(note => note._id === noteId ? response.data : note));
      setEditingNote(null);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to update note' 
      };
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/notes/${noteId}`);
      setNotes(notes.filter(note => note._id !== noteId));
    } catch (error) {
      setError('Failed to delete note');
      console.error('Delete note error:', error);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading notes...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>📚 Notes Manager</h1>
          <div className="header-actions">
            <span className="welcome-text">Welcome, {user?.name}!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          {error && <div className="error-message">{error}</div>}
          
          <div className="notes-header">
            <h2>Your Notes</h2>
            <button 
              onClick={() => setShowForm(true)} 
              className="add-note-button"
              disabled={showForm}
            >
              ➕ Add New Note
            </button>
          </div>

          {showForm && (
            <NoteForm
              note={editingNote}
              onSubmit={editingNote ? 
                (data) => handleUpdateNote(editingNote._id, data) : 
                handleCreateNote
              }
              onCancel={handleCancelForm}
            />
          )}

          <NoteList
            notes={notes}
            onEdit={handleEdit}
            onDelete={handleDeleteNote}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;