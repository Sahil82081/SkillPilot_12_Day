import 'dotenv/config';

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

if (isProduction && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in production.');
}

if (!process.env.JWT_SECRET && nodeEnv !== 'test') {
  console.warn(
    '[config] JWT_SECRET is not set. Using a development fallback secret. Set JWT_SECRET in .env for production.'
  );
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  jwtSecret: process.env.JWT_SECRET || 'skillpilot-day11-dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  staticUser: {
    id: 'user-1',
    username: process.env.DEMO_USERNAME || 'admin',
    password: process.env.DEMO_PASSWORD || 'password123',
    role: 'user',
  },
};
