# TubeGraph Analytics - Backend API

Professional YouTube Channel Analytics Platform with Graph Visualization

## 📋 Features

- 🔐 **JWT Authentication** - Secure user signup and login
- 📊 **Channel Analytics** - Real-time YouTube channel metrics
- 🎬 **Video Analysis** - Trending video detection and performance metrics
- 🔗 **Network Discovery** - Find related channels and collaborators
- 📈 **Dashboard Ready** - Structured data for analytics visualization
- 🚀 **RESTful API** - Clean, documented endpoints

## 🛠️ Tech Stack

- **Runtime**: Node.js with ES Modules
- **Server**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs for password hashing
- **HTTP Client**: axios
- **Validation**: express-validator

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas cloud)
- YouTube Data API Key

### Setup Steps

1. **Clone and Navigate**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your credentials:
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/tubegraph
   JWT_SECRET=your_secret_key_here
   YOUTUBE_API_KEY=your_youtube_api_key
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

   Server will start on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Channels
- `POST /api/channels/analyze` - Analyze YouTube channel (protected)
- `GET /api/channels` - List user's channels (protected)
- `GET /api/channels/:channelId/analytics` - Get channel analytics (protected)

### System
- `GET /api/health` - Health check
- `GET /api/version` - API version info

## 🔐 Authentication

All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

Tokens are valid for 7 days.

## 📁 Project Structure

```
.
├── server.js                 # Main entry point
├── package.json              # Dependencies
├── .env.example              # Environment template
├── auth_middleware.js        # JWT verification
├── auth_routes.js            # Auth endpoints
├── authController.js         # Auth logic
├── User_Model.js             # User schema
├── channel_routes.js         # Channel endpoints
├── channelController.js      # Channel logic
├── Channel_Model.js          # Channel schema
├── youtubeService.js         # YouTube API service
└── README.md                 # This file
```

## 🚀 Getting Started

### Start Development Server
```bash
npm run dev
```

### Test Health Endpoint
```bash
curl http://localhost:5000/api/health
```

### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Analyze Channel
```bash
curl -X POST http://localhost:5000/api/channels/analyze \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "channelUrl": "https://www.youtube.com/channel/UCxxxxxx"
  }'
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb+srv://... |
| JWT_SECRET | Secret key for JWT signing | your-secret-key |
| YOUTUBE_API_KEY | YouTube Data API v3 key | AIzaSy... |
| PORT | Server port | 5000 |
| NODE_ENV | Environment type | development/production |
| FRONTEND_URL | Frontend app URL | http://localhost:3000 |

## 🧪 Testing

```bash
# Health check
npm run test:health

# API testing with sample data
npm run test:api
```

## 📝 API Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { /* ... */ }
}
```

### Error Response
```json
{
  "error": "Error message"
}
```

## 🔄 Next Steps

1. ✅ Backend setup complete
2. 📊 Next: Frontend React setup
3. 🎨 Then: Dashboard components
4. 📈 Then: Chart integration
5. 🔗 Finally: Graph visualization

## 📖 Learning Resources

- [Express.js Documentation](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [YouTube Data API](https://developers.google.com/youtube/v3)
- [JWT Introduction](https://jwt.io)

## 🤝 Contributing

This is a project template. Feel free to extend with:
- Additional validation
- Rate limiting
- Caching strategies
- WebSocket for real-time updates
- Advanced analytics algorithms

## 📄 License

MIT

---

**Status**: Backend API ✅ Ready for Frontend Integration
"# graph-analytics-on-social-network" 
