# Guitar Lesson - Full Stack Application

A comprehensive web application for learning guitar from beginner to advanced levels with interactive lessons, quizzes, practice tools, and progress tracking.

## Features

### Student Features
- ✓ User authentication (Register/Login)
- ✓ Browse lessons by level and module
- ✓ Watch video lessons
- ✓ Read lesson notes and PDFs
- ✓ Take interactive quizzes
- ✓ Track learning progress
- ✓ Save favorite lessons
- ✓ Access chord library
- ✓ Practice tools (Metronome, Tuner, Chord Trainer, Scale Trainer)
- ✓ Song practice with chords

### Instructor/Admin Features
- ✓ Create and manage lessons
- ✓ Upload video lessons and materials
- ✓ Create quizzes with various question types
- ✓ View student progress and analytics
- ✓ Manage chord library
- ✓ Manage song database

### Learning Modules

**Module 1 - Beginner**
- Parts of a guitar
- Proper posture
- Tuning techniques
- Basic strumming
- Open chords (C, G, D, Em, Am)

**Module 2 - Intermediate**
- Barre chords
- Fingerstyle basics
- Power chords
- Scales and modes
- Rhythm patterns

**Module 3 - Advanced**
- Soloing techniques
- Improvisation
- Advanced modes
- Sweep picking
- Complex fingerstyle

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS
- Axios for API calls
- React Router for navigation
- Zustand for state management

### Backend
- Node.js with Express.js
- JWT authentication
- MySQL database
- Multer for file uploads

### Database
- MySQL with comprehensive schema
- Tables for users, lessons, quizzes, progress, chords, songs, and more

## Project Structure

```
guitar-lesson/
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   ├── context/         # State management
│   │   ├── utils/           # Utilities
│   │   ├── assets/          # Static assets
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── backend/                  # Node.js/Express application
│   ├── routes/              # API routes
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Express middleware
│   ├── models/              # Database models
│   ├── config/              # Configuration
│   ├── utils/               # Utilities
│   ├── uploads/             # File storage
│   ├── app.js               # Main app file
│   ├── package.json
│   └── .env.example
│
├── database/                # Database files
│   ├── schema.sql          # Database schema
│   └── sample_data.sql     # Sample data
│
└── README.md               # This file
```

## Installation Guide

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

### Step 1: Database Setup

1. Open MySQL and create the database:
```bash
mysql -u root -p < database/schema.sql
```

2. (Optional) Load sample data:
```bash
mysql -u root -p guitar_lesson < database/sample_data.sql
```

### Step 2: Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Copy environment example and configure:
```bash
copy .env.example .env
```

3. Edit `.env` with your MySQL credentials:
```env
PORT=5000
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=yourpassword
DATABASE_NAME=guitar_lesson
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Install dependencies:
```bash
npm install
```

5. Start the server:
```bash
npm start
```
For development with auto-reload:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. Navigate to frontend directory (in a new terminal):
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Application will run on `http://localhost:5173`

## API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Lessons
- `GET /api/lessons` - Get all lessons (with filters)
- `GET /api/lessons/:id` - Get specific lesson
- `POST /api/lessons` - Create lesson (instructor only)
- `PUT /api/lessons/:id` - Update lesson (instructor only)
- `DELETE /api/lessons/:id` - Delete lesson (instructor only)

### Quizzes
- `GET /api/quizzes/:lessonId` - Get quiz for lesson
- `POST /api/quizzes/submit/answer` - Submit quiz answers
- `POST /api/quizzes` - Create quiz (instructor only)

### Progress
- `GET /api/progress` - Get user progress
- `POST /api/progress/update` - Update progress
- `POST /api/progress/complete/:lessonId` - Mark lesson complete
- `GET /api/progress/module/:module` - Get module progress

### Favorites
- `GET /api/favorites` - Get favorite lessons
- `POST /api/favorites` - Add favorite
- `DELETE /api/favorites/:id` - Remove favorite

### Chords
- `GET /api/chords` - Get all chords
- `GET /api/chords/:id` - Get specific chord
- `GET /api/chords/search/query` - Search chords
- `POST /api/chords` - Create chord (instructor only)

### Songs
- `GET /api/songs` - Get all songs
- `GET /api/songs/:id` - Get specific song
- `POST /api/songs` - Create song (instructor only)

## Database Schema

### Users Table
- id (INT, Primary Key)
- name (VARCHAR)
- email (VARCHAR, Unique)
- password (VARCHAR, Hashed)
- role (ENUM: student, instructor, admin)
- profile_image (VARCHAR)
- bio (TEXT)
- phone (VARCHAR)

### Lessons Table
- id (INT, Primary Key)
- title (VARCHAR)
- description (TEXT)
- level (ENUM: beginner, intermediate, advanced)
- module (INT: 1, 2, 3)
- video_url (VARCHAR)
- pdf_url (VARCHAR)
- duration (INT)
- content (LONGTEXT)
- instructor_id (INT, Foreign Key)

### Quizzes Table
- id (INT, Primary Key)
- lesson_id (INT, Foreign Key)
- question (VARCHAR)
- question_type (ENUM: multiple_choice, true_false, audio_identification)
- option_a, option_b, option_c, option_d (VARCHAR)
- correct_answer (VARCHAR)
- explanation (VARCHAR)
- audio_url (VARCHAR)

### Progress Table
- id (INT, Primary Key)
- user_id (INT, Foreign Key)
- lesson_id (INT, Foreign Key)
- completed (BOOLEAN)
- quiz_score (INT)
- practice_time (INT)

### Favorites Table
- id (INT, Primary Key)
- user_id (INT, Foreign Key)
- lesson_id (INT, Foreign Key)

### Chords Table
- id (INT, Primary Key)
- name (VARCHAR)
- chord_type (VARCHAR)
- diagram_url (VARCHAR)
- audio_url (VARCHAR)
- finger_placement (JSON)
- difficulty (ENUM)

### Songs Table
- id (INT, Primary Key)
- title (VARCHAR)
- artist (VARCHAR)
- difficulty (ENUM)
- lyrics_with_chords (LONGTEXT)
- tempo (INT)

### Certificates Table
- id (INT, Primary Key)
- user_id (INT, Foreign Key)
- module (INT)
- issued_at (TIMESTAMP)

### Practice Sessions Table
- id (INT, Primary Key)
- user_id (INT, Foreign Key)
- practice_type (VARCHAR)
- duration (INT)
- created_at (TIMESTAMP)

### Achievements Table
- id (INT, Primary Key)
- user_id (INT, Foreign Key)
- achievement_type (VARCHAR)
- badge_image (VARCHAR)
- earned_at (TIMESTAMP)

## Sample Login Credentials

After loading sample data:

**Admin Account:**
- Email: `admin@example.com`
- Password: `password123`

**Instructor Account:**
- Email: `john@example.com`
- Password: `password123`

**Student Account:**
- Email: `alice@example.com`
- Password: `password123`

## Usage Examples

### Register a New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Lessons
```bash
curl http://localhost:5000/api/lessons?level=beginner&module=1
```

### Submit Quiz
```bash
curl -X POST http://localhost:5000/api/quizzes/submit/answer \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "lessonId": 1,
    "answers": {
      "1": "A",
      "2": "B",
      "3": "C"
    }
  }'
```

## Advanced Features

### Practice Tools
- **Metronome**: Adjustable tempo (40-240 BPM)
- **Guitar Tuner**: Standard tuning with reference frequencies
- **Chord Trainer**: Interactive chord identification quiz
- **Scale Trainer**: Practice major, minor, pentatonic, and blues scales

### Security Features
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Protected API endpoints
- CORS configuration

### File Upload
- Support for video lessons (MP4, WebM, OGG)
- PDF materials upload
- Chord diagrams (JPG, PNG)
- Audio files for chord samples

## Performance Optimization

- Database indexing on frequently queried fields
- Pagination for lesson lists
- Lazy loading of images
- Efficient API calls with filters

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Troubleshooting

### Database Connection Error
- Ensure MySQL server is running
- Check credentials in `.env` file
- Verify database exists

### Port Already in Use
- Change PORT in `.env` file
- Or kill process using the port

### CORS Error
- Ensure backend is running on correct URL
- Check CORS configuration in `app.js`
- Update frontend API URL if needed

## Future Enhancements

- [ ] AI-powered lesson recommendations
- [ ] Voice recognition for chord detection
- [ ] Real-time practice feedback
- [ ] Student leaderboard
- [ ] Achievement badges and gamification
- [ ] Mobile app (React Native)
- [ ] Video streaming optimization
- [ ] Live instructor sessions
- [ ] Payment integration for premium content
- [ ] Social features (forums, chat)

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For support, email support@guitarlession.com or create an issue in the repository.

## Credits

Created with ❤️ for guitar enthusiasts worldwide.

---

**Last Updated:** 2024
**Version:** 1.0.0
