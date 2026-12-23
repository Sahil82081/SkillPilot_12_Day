import crypto from 'node:crypto';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';

const router = Router();

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

function safeEqual(input, expected) {
  return crypto.timingSafeEqual(sha256(input), sha256(expected));
}

// POST /login - validates static user credentials and returns a signed JWT
router.post('/login', (req, res) => {
  const { username, password } = req.body ?? {};

  if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
    return res.status(400).json({
      message: 'Username and password are required.',
    });
  }

  const trimmedUsername = username.trim();
  const isUsernameValid = safeEqual(trimmedUsername, config.staticUser.username);
  const isPasswordValid = safeEqual(password, config.staticUser.password);

  if (!isUsernameValid || !isPasswordValid) {
    return res.status(401).json({
      message: 'Invalid username or password.',
    });
  }

  const user = {
    id: config.staticUser.id,
    username: config.staticUser.username,
    role: config.staticUser.role,
  };

  const token = jwt.sign(
    {
      sub: user.id,
      username: user.username,
      role: user.role,
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );

  return res.status(200).json({
    token,
    user,
    expiresIn: config.jwtExpiresIn,
  });
});

export default router;
