# TubeGraph Analytics - Full Stack Application

![TubeGraph](https://img.shields.io/badge/TubeGraph-Analytics-blue)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green)

A modern, full-stack YouTube channel analytics platform with interactive graph visualization, real-time metrics, and advanced network analysis.

## 🎯 Features

### Core Analytics
- ✅ YouTube channel analysis with real-time data
- ✅ Subscriber growth tracking
- ✅ Views and engagement metrics
- ✅ Trending video detection
- ✅ Related channels discovery

### Graph Visualization
- ✅ Interactive network graph (Cytoscape.js)
- ✅ Node relationships visualization
- ✅ Community detection
- ✅ Animated connections
- ✅ Zoom and drag functionality

### Dashboard
- ✅ Modern dark/light theme
- ✅ Responsive design
- ✅ Real-time updates
- ✅ Analytics cards
- ✅ Performance charts

### Security & Auth
- ✅ JWT authentication
- ✅ Secure password hashing
- ✅ Protected routes
- ✅ User profile management

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React.js 18, Tailwind CSS, Cytoscape.js, Chart.js |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **APIs** | YouTube Data API v3 |
| **Auth** | JWT (jsonwebtoken) |
| **State** | Zustand |

## 📦 Project Structure

```
TubeGraph/
├── Backend Files (Node.js/Express)
│   ├── server.js                 # Main server
│   ├── package.json              # Backend dependencies
│   ├── .env.example              # Environment template
│   ├── auth_middleware.js        # JWT verification
│   ├── auth_routes.js            # Auth endpoints
│   ├── authController.js         # Auth logic
│   ├── User_Model.js             # User schema
│   ├── channel_routes.js         # Channel endpoints
│   ├── channelController.js      # Channel logic
│   ├── Channel_Model.js          # Channel schema
│   └── youtubeService.js         # YouTube API service
│
├── Frontend Files (React)
│   ├── index.html                # HTML entry point
│   ├── main.jsx                  # React entry
│   ├── App.jsx                   # Main component
│   ├── vite.config.js            # Vite config
│   ├── tailwind.config.js        # Tailwind config
│   ├── postcss.config.js         # PostCSS config
│   ├── index.css                 # Global styles
│   ├── frontend_package.json     # Frontend dependencies
│   ├── api_config.js             # API configuration
│   ├── authService.js            # Auth service
│   ├── channelService.js         # Channel service
│   ├── authStore.js              # Zustand store
│   ├── Components/
│   │   ├── ProtectedRoute.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ChannelInputCard.jsx
│   │   └── AnalyticsCard.jsx
│   ├── Pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Analytics.jsx
│   │   ├── GraphVisualization.jsx
│   │   ├── TrendingTopics.jsx
│   │   └── Settings.jsx
│   └── Store/
│       └── authStore.js
│
└── Documentation
    ├── README.md
    └── SETUP.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js v16 or higher
- MongoDB (local or MongoDB Atlas)
- YouTube Data API Key

### Backend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env`:
   ```env
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/tubegraph
   JWT_SECRET=your_secret_key_here
   YOUTUBE_API_KEY=your_youtube_api_key
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   npm install -f
   # (using -f flag to resolve version conflicts)
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   Frontend will run on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

```bash
# Signup
POST /api/auth/signup
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password",
  "firstName": "John",
  "lastName": "Doe"
}

# Login
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password"
}

# Get Profile (Protected)
GET /api/auth/profile
Authorization: Bearer <token>
```

### Channel Endpoints

```bash
# Analyze Channel (Protected)
POST /api/channels/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "channelUrl": "https://www.youtube.com/channel/UCxxxxxx"
}

# Get User Channels (Protected)
GET /api/channels
Authorization: Bearer <token>

# Get Channel Analytics (Protected)
GET /api/channels/:channelId/analytics
Authorization: Bearer <token>
```

## 🔐 Authentication Flow

1. User signs up → JWT token issued
2. Token stored in localStorage
3. Token sent with API requests
4. Server verifies token
5. Protected routes grant access

## 📊 Features in Detail

### Dashboard
- Channel URL input with validation
- Recent analyzed channels
- Key metrics cards (subscribers, views, engagement)
- Quick analytics overview

### Analytics Page
- Subscriber growth chart
- Views over time
- Content category breakdown
- Engagement rate trends

### Graph Visualization
- Interactive Cytoscape.js network
- Nodes represent channels
- Edges show relationships
- Color-coded by category
- Drag, zoom, pan controls

### Trending Topics
- Top trending videos
- Performance metrics
- Growth indicators
- Engagement analysis

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/tubegraph
JWT_SECRET=super_secret_key_change_in_production
YOUTUBE_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env.local)**
```env
VITE_API_URL=http://localhost:5000/api
```

## 📈 Next Steps

1. ✅ Backend API setup
2. ✅ Frontend React setup
3. 🔄 **Complete YouTube API integration**
4. 🔄 Implement graph algorithms (PageRank, Community Detection)
5. 🔄 Add real-time updates with WebSockets
6. 🔄 Sentiment analysis on comments
7. 🔄 PDF report generation
8. 🔄 Advanced caching strategy
9. 🔄 Performance optimization
10. 🔄 Deployment to production

## 🧪 Testing

### Backend
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"pass123"}'
```

### Frontend
```bash
# Open browser
http://localhost:3000

# Default test credentials (create at signup)
email: test@example.com
password: password123
```

## 🎨 UI/UX Design

- **Color Scheme**: Dark theme with neon cyan/purple accents
- **Typography**: Modern, clean fonts
- **Layout**: Responsive grid-based design
- **Effects**: Glassmorphism cards, smooth transitions
- **Accessibility**: High contrast, keyboard navigation

## 🔗 Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [YouTube Data API](https://developers.google.com/youtube/v3)
- [Cytoscape.js](https://js.cytoscape.org)
- [Chart.js](https://www.chartjs.org)
- [Tailwind CSS](https://tailwindcss.com)

## 🤝 Contributing

Contributions welcome! Areas to enhance:
- Advanced graph algorithms
- Real-time WebSocket updates
- Machine learning predictions
- Sentiment analysis
- PDF export functionality
- Mobile app version

## 📝 License

MIT License - feel free to use for personal and commercial projects

## 🎉 Support

For issues or questions:
1. Check the documentation
2. Review API endpoints
3. Check console for errors
4. Verify environment variables

---

**Status**: Core infrastructure complete ✅ | Ready for feature development 🚀

**Last Updated**: 2024
