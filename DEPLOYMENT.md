# Guitar Lesson - Production Deployment Guide

## Pre-Deployment Checklist

### Backend
- [ ] Change JWT_SECRET to a strong random value
- [ ] Set NODE_ENV=production
- [ ] Update DATABASE_HOST to production database
- [ ] Enable HTTPS only
- [ ] Configure proper CORS origins
- [ ] Set up email service for notifications
- [ ] Enable rate limiting
- [ ] Set up error logging and monitoring
- [ ] Run security audit: `npm audit`

### Frontend
- [ ] Update API_URL to production backend
- [ ] Enable analytics
- [ ] Set up error tracking
- [ ] Optimize images and assets
- [ ] Test all features thoroughly
- [ ] Run build: `npm run build`

## Deployment Options

### Option 1: Heroku

#### Backend
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name-backend
git push heroku main
heroku config:set DATABASE_HOST=your_db_host
heroku config:set JWT_SECRET=your_secret_key
```

#### Frontend
```bash
# Build frontend
cd frontend
npm run build

# Deploy to Netlify or Vercel
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 2: AWS

#### Backend (EC2)
1. Launch EC2 instance
2. SSH into instance
3. Install Node.js and PM2
4. Clone repository
5. Install dependencies
6. Set environment variables
7. Start with PM2: `pm2 start app.js --name guitar-api`
8. Set up Nginx as reverse proxy

#### Frontend (S3 + CloudFront)
1. Build frontend: `npm run build`
2. Upload dist folder to S3
3. Create CloudFront distribution
4. Point domain to CloudFront

#### Database (RDS)
1. Create MySQL RDS instance
2. Update DATABASE_HOST in backend environment
3. Run schema.sql on RDS

### Option 3: DigitalOcean

#### App Platform (Easiest)
```bash
# Create app.yaml in root directory
# Connect GitHub repository
# Deploy through dashboard
```

#### Droplet (Manual)
1. Create Droplet with Node.js
2. SSH into Droplet
3. Clone repository
4. Install and configure PM2
5. Set up Nginx
6. Configure SSL with Let's Encrypt

### Option 4: Vercel (Frontend) + Railway (Backend)

#### Frontend on Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Backend on Railway
```bash
npm install -g railway
railway login
railway up
railway variable add JWT_SECRET=your_secret
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
DATABASE_HOST=production_db_host
DATABASE_USER=prod_user
DATABASE_PASSWORD=strong_password_here
DATABASE_NAME=guitar_lesson_prod
JWT_SECRET=very_long_random_string_here
JWT_EXPIRE=7d
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com
```

### Frontend (.env)
```env
VITE_API_URL=https://api.yourdomain.com
```

## Database Migration

1. Set up production MySQL server
2. Run schema.sql:
```bash
mysql -h production_host -u root -p guitar_lesson_prod < database/schema.sql
```

3. Backup existing database (if migrating):
```bash
mysqldump -h old_host -u user -p database > backup.sql
mysql -h new_host -u user -p database < backup.sql
```

## SSL/HTTPS Setup

### Let's Encrypt (Free)
```bash
sudo apt-get install certbot
sudo certbot certonly --standalone -d yourdomain.com
```

### Nginx Configuration
```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:5000;
    }
}
```

## Monitoring and Maintenance

### PM2 Monitoring (Backend)
```bash
pm2 monit                    # Real-time monitoring
pm2 logs                     # View logs
pm2 restart app.js           # Restart
pm2 start app.js --max-memory-restart 500M  # Memory limit
```

### Database Backups
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -h $DB_HOST -u $DB_USER -p$DB_PASS guitar_lesson_prod > backup_$DATE.sql
```

### Performance Monitoring
- Set up Google Analytics
- Use Sentry for error tracking
- Monitor server resources
- Set up uptime monitoring

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (AWS ALB, Nginx)
- Multiple backend instances
- Database read replicas
- CDN for static assets

### Caching
```javascript
// Add Redis for session caching
const redis = require('redis');
const client = redis.createClient();
```

### Database Optimization
- Add appropriate indexes
- Archive old data
- Set up query monitoring
- Use connection pooling

## Security Hardening

### Backend
- [ ] Enable HTTPS only
- [ ] Set secure headers (Helmet.js)
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable CORS properly
- [ ] Implement request logging
- [ ] Set up WAF (Web Application Firewall)

### Frontend
- [ ] Content Security Policy headers
- [ ] Prevent XSS attacks
- [ ] Secure cookies (HttpOnly, Secure, SameSite)
- [ ] Regular dependency updates

### Database
- [ ] Strong passwords
- [ ] Regular backups
- [ ] Restricted user permissions
- [ ] Encrypted connections
- [ ] Backup to separate location

## Rollback Plan

```bash
# Keep previous version ready
git tag v1.0.0 deployment_commit
git tag v1.0.1 new_deployment_commit

# Quick rollback
git checkout v1.0.0
npm install
pm2 restart app.js
```

## Performance Optimization

### Frontend
- Minify and compress assets
- Lazy load images
- Code splitting for routes
- Cache busting with version numbers

### Backend
- Enable gzip compression
- Implement caching headers
- Use database connection pooling
- Optimize queries

### Build Commands
```bash
# Frontend production build
npm run build

# Analyze bundle size
npm install -g webpack-bundle-analyzer
```

## Monitoring Scripts

```bash
# Health check
curl https://api.yourdomain.com/api/health

# Monitor uptime
watch 'curl -s https://api.yourdomain.com/api/health | jq .'
```

## Common Issues

| Issue | Solution |
|-------|----------|
| Database connection timeout | Increase timeout, check network, verify credentials |
| High memory usage | Enable memory limit in PM2, check for memory leaks |
| Slow API responses | Check database queries, enable caching, scale horizontally |
| CORS errors in production | Update CORS configuration with production URL |
| SSL certificate errors | Verify certificate validity, check DNS setup |

## Support

For deployment issues:
1. Check application logs
2. Verify environment variables
3. Test database connectivity
4. Check API responses with curl
5. Review security settings

---

Remember: Always test thoroughly in a staging environment before deploying to production!
