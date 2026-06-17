# Quick Start Guide

## 5-Minute Setup

### 1. Database (1 min)
```bash
# Open MySQL and run:
mysql -u root -p < database/schema.sql
mysql -u root -p guitar_lesson < database/sample_data.sql
```

### 2. Backend (2 min)
```bash
cd backend
cp .env.example .env
# Edit .env with your database credentials
npm install
npm start
```
Backend running on: `http://localhost:5000`

### 3. Frontend (2 min)
```bash
cd frontend
npm install
npm run dev
```
Frontend running on: `http://localhost:5173`

## Test the Application

1. Open http://localhost:5173 in your browser
2. Register a new account or use sample credentials:
   - Email: `alice@example.com`
   - Password: `password123`
3. Explore lessons, quizzes, and practice tools

## Useful Commands

### Backend
```bash
npm start          # Production mode
npm run dev        # Development mode with auto-reload
npm test           # Run tests (if configured)
```

### Frontend
```bash
npm run dev        # Development server with hot reload
npm run build      # Build for production
npm run preview    # Preview production build
```

## API Testing

Use Postman or cURL to test API endpoints:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"password123","passwordConfirm":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'

# Get Lessons (no auth needed)
curl http://localhost:5000/api/lessons

# Get Profile (requires token)
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Cannot connect to database | Check MySQL is running, verify credentials in .env |
| Port 5000 already in use | Change PORT in backend/.env or kill process |
| Port 5173 already in use | Vite will use next available port automatically |
| CORS errors | Ensure backend is running before starting frontend |
| Blank page on frontend | Check browser console for errors, ensure API is running |

## Next Steps

1. Customize the theme colors in `frontend/tailwind.config.js`
2. Add your own lessons through the admin panel
3. Upload chord diagrams and audio files
4. Configure email sending for notifications
5. Deploy to production (AWS, Heroku, DigitalOcean, etc.)

## File Structure to Remember

```
backend/
  - app.js                 (Main server file)
  - routes/                (API endpoints)
  - controllers/           (Business logic)
  - config/database.js     (Database config)
  
frontend/
  - src/App.jsx           (Main app component)
  - src/pages/            (Page components)
  - src/services/api.js   (API calls)
  - tailwind.config.js    (Styling)

database/
  - schema.sql            (Database structure)
  - sample_data.sql       (Test data)
```

## Important Notes

- ⚠️ Change JWT_SECRET in production
- ⚠️ Use strong database passwords in production
- ⚠️ Enable HTTPS in production
- ⚠️ Set NODE_ENV=production in production
- ⚠️ Configure proper CORS for your domain

## Getting Help

- Check the main README.md for detailed documentation
- Look at example API calls in the README
- Check browser console for frontend errors
- Check terminal for backend logs
- Verify database connection with MySQL CLI

---

Happy Learning! 🎸
