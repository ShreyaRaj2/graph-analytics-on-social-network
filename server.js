import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './auth_routes.js';
import channelRoutes from './channel_routes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:3000';
    if (!origin || origin === allowedOrigin || origin.startsWith('http://localhost:')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tubegraph';
const isPlaceholderMongoUri = uri => /mongodb\+srv:\/\/(username|user|<username>|<user>|your_[^:]+):|cluster\.mongodb\.net|your_mongodb_connection_string/.test(uri);
const mongoUri = isPlaceholderMongoUri(MONGODB_URI) ? 'mongodb://localhost:27017/tubegraph' : MONGODB_URI;
if (mongoUri !== MONGODB_URI) {
  console.warn('⚠️  MONGODB_URI is using a placeholder value. Falling back to local MongoDB at mongodb://localhost:27017/tubegraph.');
}
mongoose.connect(mongoUri)
  .then(() => console.log('✓ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);

// Health Check Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'TubeGraph Backend is running', 
    timestamp: new Date(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

app.get('/api/version', (req, res) => {
  res.json({ 
    version: '1.0.0', 
    name: 'TubeGraph Analytics',
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'TubeGraph Analytics Backend API',
    endpoints: {
      auth: '/api/auth',
      channels: '/api/channels',
      health: '/api/health'
    }
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📊 MongoDB: ${mongoUri.includes('mongodb+srv') ? 'Atlas Cloud' : 'Local'}`);
});
