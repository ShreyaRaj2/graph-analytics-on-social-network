// Auth Routes
// Location: routes/auth.js

import express from 'express';
import { signup, login, getProfile } from './authController.js';
import { verifyToken } from './auth_middleware.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/profile', verifyToken, getProfile);

export default router;
