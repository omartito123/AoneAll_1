import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UserRepository } from './repositories/user.repository';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        privateKey: config.get('jwt.privateKey'),
        publicKey: config.get('jwt.publicKey'),
        signOptions: {
          algorithm: config.get('jwt.algorithm'),
          expiresIn: config.get('jwt.accessExpiresIn'),
        },
        verifyOptions: {
          algorithms: [config.get('jwt.algorithm')],
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, TokenService, JwtStrategy, UserRepository],
  exports: [AuthService, TokenService],
})
export class AuthModule {}
