# 📚 Notes Manager App - MERN Stack

A full-stack web application for managing personal notes with user authentication.

## Features

### User Side
- ✅ User registration & login (email + password)
- ✅ Add new notes (title + description)
- ✅ View list of all notes
- ✅ Edit or delete any note
- ✅ Logout option

### Tech Stack
- **Frontend**: React.js with React Router
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **HTTP Client**: Axios

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone/Navigate to the project directory**
   ```bash
   cd intern
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

1. **Backend Environment Variables**
   Create/edit `backend/.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/notes-manager
   JWT_SECRET=your-secret-key-here-change-in-production
   NODE_ENV=development
   ```

2. **MongoDB Setup**
   - Install MongoDB locally, OR
   - Use MongoDB Atlas (cloud database)
   - Update `MONGODB_URI` in `.env` file accordingly

### Running the Application

1. **Start MongoDB** (if using local installation)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on http://localhost:5000

3. **Start Frontend (in a new terminal)**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Notes (Protected Routes)
- `GET /api/notes` - Get all notes of logged-in user
- `POST /api/notes` - Add new note
- `PUT /api/notes/:id` - Edit note
- `DELETE /api/notes/:id` - Delete note

## Usage

1. **Register**: Create a new account with name, email, and password
2. **Login**: Sign in with your email and password
3. **Dashboard**: View all your notes
4. **Add Note**: Click "Add New Note" to create a note
5. **Edit Note**: Click the edit (✏️) button on any note
6. **Delete Note**: Click the delete (🗑️) button on any note
7. **Logout**: Click "Logout" to sign out

## Project Structure

```
intern/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Note.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── notes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── NoteCard.js
    │   │   ├── NoteForm.js
    │   │   ├── NoteList.js
    │   │   ├── PrivateRoute.js
    │   │   └── Note.css
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── Auth.css
    │   │   └── Dashboard.css
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## Security Features

- Password hashing using bcryptjs
- JWT-based authentication
- Protected routes (frontend & backend)
- Input validation
- CORS enabled for cross-origin requests

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - Verify database permissions

2. **Port Already in Use**
   - Backend: Change PORT in .env file
   - Frontend: Use different port when prompted

3. **CORS Issues**
   - Ensure backend CORS is properly configured
   - Check API URLs in frontend code

4. **Authentication Issues**
   - Clear browser localStorage
   - Check JWT_SECRET in backend .env
   - Verify token expiration

## Future Enhancements

- [ ] Admin panel (bonus feature)
- [ ] Note categories/tags
- [ ] Search functionality
- [ ] Rich text editor
- [ ] File attachments
- [ ] Sharing notes
- [ ] Dark mode
- [ ] Mobile responsiveness improvements

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is for educational purposes.