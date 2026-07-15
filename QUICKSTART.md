# TubeGraph Analytics - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Backend Setup
```bash
# Navigate to project directory
cd C:\Users\User\OneDrive\Desktop\Graph

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# MONGODB_URI=your_mongodb_connection_string
# YOUTUBE_API_KEY=your_youtube_api_key
# JWT_SECRET=your_secret_key

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Backend running on: `http://localhost:5000`

### Step 2: Frontend Setup
```bash
# In a new terminal, install frontend deps
npm install

# Start React development server  
npm run dev
```

✅ Frontend running on: `http://localhost:3000`

### Step 3: Test the Application
1. Open `http://localhost:3000`
2. Click "Sign up" to create account
3. Fill in details:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `Test@1234`
4. Click "Create Account"
5. You should be redirected to Dashboard

### Step 4: Analyze a YouTube Channel
1. On the Dashboard page
2. Paste a YouTube channel URL:
   ```
   https://www.youtube.com/channel/UCxxxxxx
   ```
3. Click "Analyze"
4. View channel metrics and analytics

## 📝 Example API Calls

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Create Account
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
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

### Analyze Channel
```bash
# Replace TOKEN with your JWT token from login
curl -X POST http://localhost:5000/api/channels/analyze \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "channelUrl": "https://www.youtube.com/channel/UCxxxxxx"
  }'
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in .env
PORT=5001
```

### MongoDB Connection Failed
- Check MONGODB_URI in .env
- Ensure MongoDB is running locally OR
- Use MongoDB Atlas cloud connection string

### npm install errors
```bash
# Clear cache and reinstall
npm cache clean --force
rm package-lock.json
npm install
```

### CORS Errors
- Ensure FRONTEND_URL in backend .env matches your frontend URL
- Default: `http://localhost:3000`

## 📚 Key Files

| File | Purpose |
|------|---------|
| `server.js` | Express server entry point |
| `App.jsx` | React app main component |
| `.env.example` | Environment template |
| `package.json` | Dependencies config |
| `authService.js` | Authentication logic |
| `channelService.js` | Channel API calls |

## 🎯 What's Included

✅ **Authentication**
- User signup/login
- JWT tokens
- Protected routes
- Password hashing

✅ **Frontend**
- Login/Signup pages
- Responsive dashboard
- Navigation sidebar
- Analytics cards

✅ **Backend**
- Express API server
- MongoDB integration
- User management
- Channel analysis endpoints

✅ **Database**
- User schema
- Channel schema
- Proper indexing
- Validation rules

## 🔄 Next: YouTube API Integration

Once backend and frontend are running:

1. Get YouTube Data API Key from Google Cloud Console
2. Add to .env: `YOUTUBE_API_KEY=your_key`
3. Backend will automatically use it for:
   - Fetching channel details
   - Getting video statistics
   - Finding related channels

## 📞 Support

**Backend Issues?**
- Check browser console for errors
- Review backend logs
- Verify MongoDB connection
- Check API response format

**Frontend Issues?**
- Clear browser cache
- Check network tab in DevTools
- Verify API endpoints in api_config.js
- Review Zustand store state

## 🎉 Success!

You now have a fully functional TubeGraph Analytics application!

### Next Steps:
1. Customize the dashboard
2. Add your YouTube API key
3. Implement graph visualization
4. Add more charts
5. Deploy to production

---

**Need Help?**
- See SETUP.md for detailed docs
- Check README.md for full docs
- Review PROJECT_STATUS.md for progress

Happy analyzing! 🎬📊
