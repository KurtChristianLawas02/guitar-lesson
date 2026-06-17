# Node Dependencies Installation

## Backend Dependencies

### Production Dependencies
- **express** (v4.18.2) - Web framework
- **mysql** (v2.18.1) - MySQL database driver
- **jsonwebtoken** (v9.0.0) - JWT authentication
- **bcryptjs** (v2.4.3) - Password hashing
- **multer** (v1.4.5-lts.1) - File upload middleware
- **cors** (v2.8.5) - CORS middleware
- **dotenv** (v16.0.3) - Environment variables

### Development Dependencies
- **nodemon** (v2.0.20) - Auto-reload on file changes

## Frontend Dependencies

### Production Dependencies
- **react** (v18.2.0) - UI library
- **react-dom** (v18.2.0) - React DOM
- **react-router-dom** (v6.10.0) - Routing
- **axios** (v1.3.4) - HTTP client
- **zustand** (v4.3.6) - State management

### Build Tools
- **vite** (v4.1.0) - Build tool and dev server
- **@vitejs/plugin-react** (v3.1.0) - React plugin for Vite
- **tailwindcss** (v3.2.7) - CSS framework
- **postcss** (v8.4.21) - CSS transformer
- **autoprefixer** (v10.4.14) - CSS vendor prefixes

## Installation

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Notes

- All versions are locked for stability
- Update with `npm update` (check for breaking changes first)
- Use `npm audit` to check for security vulnerabilities
- Use `npm outdated` to see available updates
