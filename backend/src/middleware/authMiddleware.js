import jwt from 'jsonwebtoken';
import { config } from '../config.js';

/**
 * Verifies the Bearer JWT token from the Authorization header.
 * Attaches the decoded token payload to req.user on success.
 */
export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Authentication required. Provide a Bearer token in the Authorization header.',
    });
  }

  const token = authHeader.slice('Bearer '.length).trim();

  if (!token) {
    return res.status(401).json({
      message: 'Authentication token is missing.',
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = {
      id: decoded.sub,
      username: decoded.username,
      role: decoded.role,
    };
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: 'Session expired. Please log in again.',
      });
    }
    return res.status(401).json({
      message: 'Invalid authentication token.',
    });
  }
}
