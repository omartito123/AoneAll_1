import { registerAs } from '@nestjs/config';
import * as fs from 'fs';

export default registerAs('jwt', () => {
  const privateKeyPath = process.env['JWT_PRIVATE_KEY_PATH'];
  const publicKeyPath = process.env['JWT_PUBLIC_KEY_PATH'];

  return {
    privateKey: privateKeyPath ? fs.readFileSync(privateKeyPath, 'utf8') : process.env['JWT_SECRET'],
    publicKey: publicKeyPath ? fs.readFileSync(publicKeyPath, 'utf8') : process.env['JWT_SECRET'],
    algorithm: 'RS256' as const,
    accessExpiresIn: process.env['JWT_ACCESS_EXPIRES_IN'] ?? '15m',
    refreshExpiresIn: process.env['JWT_REFRESH_EXPIRES_IN'] ?? '30d',
  };
});
