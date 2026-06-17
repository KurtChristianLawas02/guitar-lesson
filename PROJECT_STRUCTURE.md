# Project Structure Documentation

## Complete Directory Overview

```
guitar-lesson/
│
├── frontend/                          # React + Vite Frontend Application
│   ├── src/
│   │   ├── pages/                     # Page Components (Full Pages)
│   │   │   ├── LandingPage.jsx        # Public landing page
│   │   │   ├── LoginPage.jsx          # User login page
│   │   │   ├── RegisterPage.jsx       # User registration page
│   │   │   ├── DashboardPage.jsx      # Student dashboard with progress
│   │   │   ├── LessonsPage.jsx        # Browse and filter lessons
│   │   │   ├── LessonDetailPage.jsx   # Lesson detail with video, quiz
│   │   │   ├── ChordsPage.jsx         # Chord library search
│   │   │   ├── PracticePage.jsx       # Practice tools selector
│   │   │   └── SongPage.jsx           # Song lyrics with chords
│   │   │
│   │   ├── components/                # Reusable Components
│   │   │   ├── Layout.jsx             # Main layout wrapper
│   │   │   ├── Sidebar.jsx            # Navigation sidebar
│   │   │   ├── LessonCard.jsx         # Lesson card component
│   │   │   ├── ProgressCard.jsx       # Progress statistics card
│   │   │   ├── ModuleCard.jsx         # Module progress card
│   │   │   ├── ChordCard.jsx          # Chord display card
│   │   │   └── practice/              # Practice tool components
│   │   │       ├── Metronome.jsx      # Metronome tool
│   │   │       ├── Tuner.jsx          # Guitar tuner
│   │   │       ├── ChordTrainer.jsx   # Chord identification game
│   │   │       └── ScaleTrainer.jsx   # Scale practice tool
│   │   │
│   │   ├── services/                  # API Service Layer
│   │   │   └── api.js                 # Axios instance & API calls
│   │   │       ├── authService        # Authentication endpoints
│   │   │       ├── lessonService      # Lesson endpoints
│   │   │       ├── quizService        # Quiz endpoints
│   │   │       ├── progressService    # Progress endpoints
│   │   │       ├── favoriteService    # Favorites endpoints
│   │   │       ├── chordService       # Chord library endpoints
│   │   │       └── songService        # Song endpoints
│   │   │
│   │   ├── hooks/                     # Custom React Hooks
│   │   │   └── useAuth.js
│   │   │       ├── useAuth()          # Auth hook
│   │   │       └── useAsync()         # Async data fetching hook
│   │   │
│   │   ├── context/                   # State Management (Zustand)
│   │   │   └── store.js
│   │   │       ├── useAuthStore       # Auth state
│   │   │       ├── useProgressStore   # Progress state
│   │   │       └── useLessonStore     # Lesson state
│   │   │
│   │   ├── utils/                     # Utility Functions
│   │   │   └── (utility files)
│   │   │
│   │   ├── assets/                    # Static Assets
│   │   │   └── (images, icons, etc)
│   │   │
│   │   ├── App.jsx                    # Main App Component with Routes
│   │   ├── main.jsx                   # React Entry Point
│   │   └── index.css                  # Global Styles
│   │
│   ├── public/                        # Static files served as-is
│   ├── index.html                     # HTML Entry Point
│   ├── package.json                   # Frontend Dependencies
│   ├── package-lock.json              # Dependency Lock File
│   ├── vite.config.js                 # Vite Configuration
│   ├── tailwind.config.js             # Tailwind CSS Config
│   ├── postcss.config.js              # PostCSS Config
│   ├── .env.example                   # Environment variables template
│   └── .gitignore                     # Git ignore rules
│
├── backend/                           # Node.js/Express Backend
│   ├── routes/                        # API Route Definitions
│   │   ├── authRoutes.js              # POST /api/auth/*
│   │   ├── lessonRoutes.js            # GET/POST/PUT/DELETE /api/lessons/*
│   │   ├── quizRoutes.js              # GET/POST /api/quizzes/*
│   │   ├── progressRoutes.js          # GET/POST /api/progress/*
│   │   ├── favoriteRoutes.js          # GET/POST/DELETE /api/favorites/*
│   │   ├── chordRoutes.js             # GET/POST /api/chords/*
│   │   └── songRoutes.js              # GET/POST /api/songs/*
│   │
│   ├── controllers/                   # Route Handlers (Business Logic)
│   │   ├── authController.js
│   │   │   ├── register()
│   │   │   ├── login()
│   │   │   ├── getProfile()
│   │   │   └── updateProfile()
│   │   │
│   │   ├── lessonController.js
│   │   │   ├── getLessons()
│   │   │   ├── getLesson()
│   │   │   ├── createLesson()
│   │   │   ├── updateLesson()
│   │   │   └── deleteLesson()
│   │   │
│   │   ├── quizController.js
│   │   │   ├── getQuizzes()
│   │   │   ├── submitQuiz()
│   │   │   └── createQuiz()
│   │   │
│   │   ├── progressController.js
│   │   │   ├── getProgress()
│   │   │   ├── updateProgress()
│   │   │   ├── completeLesson()
│   │   │   └── getModuleProgress()
│   │   │
│   │   ├── favoriteController.js
│   │   │   ├── addFavorite()
│   │   │   ├── removeFavorite()
│   │   │   └── getFavorites()
│   │   │
│   │   ├── chordController.js
│   │   │   ├── getChords()
│   │   │   ├── getChord()
│   │   │   ├── searchChord()
│   │   │   └── createChord()
│   │   │
│   │   └── songController.js
│   │       ├── getSongs()
│   │       ├── getSong()
│   │       └── createSong()
│   │
│   ├── middleware/                    # Express Middleware
│   │   ├── auth.js
│   │   │   ├── authenticate()         # Verify JWT token
│   │   │   └── authorize()            # Check user role
│   │   │
│   │   ├── upload.js                  # Multer file upload config
│   │   └── errorHandler.js            # Global error handler
│   │
│   ├── models/                        # Database Models/Queries
│   │   └── (ORM or raw SQL queries)
│   │
│   ├── config/                        # Configuration Files
│   │   └── database.js                # MySQL connection setup
│   │
│   ├── utils/                         # Utility Functions
│   │   ├── auth.js                    # Password hashing, JWT
│   │   └── helpers.js                 # Response formatting
│   │
│   ├── uploads/                       # Uploaded Files Storage
│   │   └── .gitkeep                   # Keep folder in git
│   │
│   ├── app.js                         # Express App Setup
│   ├── package.json                   # Backend Dependencies
│   ├── package-lock.json              # Dependency Lock File
│   ├── .env.example                   # Environment variables template
│   └── .gitignore                     # Git ignore rules
│
├── database/                          # Database Files
│   ├── schema.sql                     # Database schema & tables
│   │   ├── users table
│   │   ├── lessons table
│   │   ├── quizzes table
│   │   ├── progress table
│   │   ├── favorites table
│   │   ├── chords table
│   │   ├── songs table
│   │   ├── certificates table
│   │   ├── practice_sessions table
│   │   └── achievements table
│   │
│   └── sample_data.sql                # Sample data for testing
│       ├── Sample users (admin, instructor, students)
│       ├── Sample lessons (all modules)
│       ├── Sample chords
│       ├── Sample songs
│       ├── Sample progress data
│       └── Sample favorites
│
├── README.md                          # Main project documentation
├── QUICKSTART.md                      # Quick setup guide
├── DEPLOYMENT.md                      # Production deployment guide
├── DEPENDENCIES.md                    # Dependency information
├── PROJECT_STRUCTURE.md               # This file
└── .gitignore                         # Git ignore rules
```

## File Type Summary

### Frontend Files
```
JSX Files (Components):      20+ files
CSS/Style Config:            3 files
Config Files:                3 files
JSON Files:                  2 files
HTML:                        1 file
```

### Backend Files
```
JavaScript Route Files:      7 files
JavaScript Controller Files: 7 files
JavaScript Middleware:       3 files
JavaScript Utils:            2 files
JavaScript Config:           1 file
Main App:                    1 file
SQL Files:                   2 files
Config Files:                2 files
```

## Data Flow Architecture

### Authentication Flow
```
User Input (Login/Register)
    ↓
Frontend (LoginPage.jsx)
    ↓
authService.login() / register()
    ↓
Backend POST /api/auth/login
    ↓
authController.login()
    ↓
JWT Token Generated
    ↓
Frontend stores token in localStorage
    ↓
Zustand useAuthStore.setAuth()
    ↓
Protected Routes Available
```

### Lesson Learning Flow
```
User Browse Lessons (LessonsPage.jsx)
    ↓
lessonService.getLessons()
    ↓
GET /api/lessons (with filters)
    ↓
lessonController.getLessons()
    ↓
Database Query
    ↓
Response → Display in Grid
    ↓
User Clicks Lesson
    ↓
lessonService.getLesson(id)
    ↓
GET /api/lessons/:id
    ↓
LessonDetailPage loads:
    - Video
    - Content
    - PDF
    - Quizzes
    ↓
User Takes Quiz
    ↓
quizService.submitQuiz()
    ↓
POST /api/quizzes/submit/answer
    ↓
Score Calculated
    ↓
Progress Updated
    ↓
progressService.completeLesson()
```

### Progress Tracking Flow
```
User Takes Action (Complete Lesson/Quiz)
    ↓
progressService.updateProgress()
    ↓
POST /api/progress/update
    ↓
progressController.updateProgress()
    ↓
Insert/Update Progress Record
    ↓
Zustand useProgressStore updated
    ↓
Dashboard displays new stats
    ↓
Certificate earned (if module complete)
    ↓
INSERT INTO certificates
```

## API Endpoints Overview

### Authentication
```
POST   /api/auth/register              → Create new user
POST   /api/auth/login                 → Authenticate user
GET    /api/auth/profile               → Get user profile (Protected)
PUT    /api/auth/profile               → Update profile (Protected)
```

### Lessons
```
GET    /api/lessons                    → List lessons (filters, pagination)
GET    /api/lessons/:id                → Get lesson details
POST   /api/lessons                    → Create lesson (Instructor only)
PUT    /api/lessons/:id                → Update lesson (Instructor only)
DELETE /api/lessons/:id                → Delete lesson (Instructor only)
```

### Quizzes
```
GET    /api/quizzes/:lessonId          → Get quizzes for lesson
POST   /api/quizzes/submit/answer      → Submit quiz answers
POST   /api/quizzes                    → Create quiz (Instructor only)
```

### Progress
```
GET    /api/progress                   → Get user progress
POST   /api/progress/update            → Update progress
POST   /api/progress/complete/:id      → Mark lesson complete
GET    /api/progress/module/:module    → Get module progress
```

### Favorites
```
GET    /api/favorites                  → Get favorite lessons
POST   /api/favorites                  → Add favorite
DELETE /api/favorites/:id              → Remove favorite
```

### Chords
```
GET    /api/chords                     → List chords (filters)
GET    /api/chords/:id                 → Get chord details
GET    /api/chords/search/query        → Search chords
POST   /api/chords                     → Create chord (Instructor only)
```

### Songs
```
GET    /api/songs                      → List songs (filters)
GET    /api/songs/:id                  → Get song details
POST   /api/songs                      → Create song (Instructor only)
```

## State Management Structure

### Zustand Stores (context/store.js)

**useAuthStore**
```javascript
state: {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}
actions: {
  setAuth(user, token)
  logout()
  loadUser(user)
}
```

**useProgressStore**
```javascript
state: {
  progress: Progress[]
  summary: Summary | null
}
actions: {
  setProgress(progress, summary)
  updateProgress(lessonId, data)
}
```

**useLessonStore**
```javascript
state: {
  lessons: Lesson[]
  currentLesson: Lesson | null
  totalLessons: number
}
actions: {
  setLessons(lessons, total)
  setCurrentLesson(lesson)
}
```

## Database Schema Overview

**Users**: id, name, email, password, role, profile_image, bio, phone

**Lessons**: id, title, description, level, module, video_url, pdf_url, duration, content, instructor_id

**Quizzes**: id, lesson_id, question, question_type, options, correct_answer, explanation, audio_url

**Progress**: id, user_id, lesson_id, completed, quiz_score, practice_time

**Favorites**: id, user_id, lesson_id

**Chords**: id, name, chord_type, diagram_url, audio_url, finger_placement, difficulty

**Songs**: id, title, artist, difficulty, lyrics_with_chords, tempo

**Certificates**: id, user_id, module, issued_at

**Practice Sessions**: id, user_id, practice_type, duration

**Achievements**: id, user_id, achievement_type, badge_image, earned_at

## Development Workflow

### Starting Development
```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev

# Terminal 3 - Monitor
mysql -u root -p guitar_lesson
```

### Adding New Feature

1. **Backend**
   - Create route in `routes/`
   - Create controller in `controllers/`
   - Add any needed middleware

2. **Frontend**
   - Create service in `services/api.js`
   - Create page/component in `pages/` or `components/`
   - Connect to state in `context/store.js`
   - Add route in `App.jsx`

3. **Testing**
   - Test API with curl or Postman
   - Test frontend with browser dev tools

### Styling
- Tailwind CSS classes in components
- Custom colors in `tailwind.config.js`
- Global styles in `index.css`

## Performance Considerations

- Pagination on lesson lists
- Lazy loading of components
- Database indexing on foreign keys
- API response caching where appropriate
- Optimized bundle size

## Security Measures

- JWT authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation
- SQL injection prevention (parameterized queries)
- File upload validation

---

This structure maintains clean separation of concerns, making the codebase scalable and maintainable.
