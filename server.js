// Minimal Node/Express example for /login
// NOTE: This is a small demo. In production you'll use a DB and proper session/JWT management.
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors({
  origin: true,
  credentials: true
}));

// Demo user - replace with DB
// Password: "password123" hashed
const demoUser = {
  id: '1',
  email: 'user@example.com',
  // hashed password for "password123"
  passwordHash: '$2b$10$k9Q2gkqFZq7mWq1b2OSUauPz3gq6qQ9m4Vw6B59Y2YJ7tP8vK8a9K',
  name: 'Demo User'
};

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

// login route
app.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

  if (email.toLowerCase() !== demoUser.email) {
    // avoid leaking which field failed
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const match = await bcrypt.compare(password, demoUser.passwordHash);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ sub: demoUser.id, email: demoUser.email }, JWT_SECRET, { expiresIn: '2h' });

  // Option A: Return token in response (for SPA usage)
  return res.json({ token, user: { id: demoUser.id, email: demoUser.email, name: demoUser.name } });

  // Option B: Set httpOnly cookie:
  // res.cookie('session', token, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 2 * 60 * 60 * 1000 });
  // res.json({ user: { ... }});
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Auth demo server running on http://localhost:${port}`));