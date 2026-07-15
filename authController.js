// Auth Controller
// Location: controllers/authController.js

import bcryptjs from 'bcryptjs';
import { generateToken } from './auth_middleware.js';
import { mockDatabase, createMockUser } from './mockDatabase.js';

// Mock User class for development
class MockUser {
  constructor(data) {
    this.username = data.username;
    this.email = data.email;
    this.password = data.password;
    this.firstName = data.firstName || '';
    this.lastName = data.lastName || '';
    this._id = null;
  }

  async save() {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    return mockDatabase.save(this);
  }

  async comparePassword(plainPassword) {
    return await bcryptjs.compare(plainPassword, this.password);
  }

  toJSON() {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }

  static async findOne(query) {
    return mockDatabase.findOne(query);
  }

  static async findById(id) {
    return mockDatabase.findById(id);
  }
}

const User = MockUser;

export const signup = async (req, res) => {
  try {
    const { username, email, password, firstName, lastName } = req.body;

    // Validate input
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password,
      firstName: firstName || '',
      lastName: lastName || ''
    });

    const savedUser = await user.save();

    const token = generateToken(savedUser._id);
    res.status(201).json({
      message: 'User created successfully',
      token,
      user: savedUser.toJSON()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user._id);
    res.json({
      message: 'Login successful',
      token,
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user.toJSON());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
