import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  env: process.env['NODE_ENV'] ?? 'development',
  port: parseInt(process.env['AUTH_SERVICE_PORT'] ?? '3001', 10),
  cityId: process.env['CITY_ID'] ?? 'new-alamein',
  allowedOrigins: process.env['ALLOWED_ORIGINS']?.split(',') ?? ['http://localhost:3000'],
  bcryptRounds: parseInt(process.env['BCRYPT_ROUNDS'] ?? '12', 10),
}));
