import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { FirebaseConfigService } from '../config/firebase.config';
import { EnvironmentConfig } from '../config/environment.config';
import { User } from './interfaces/user.interface';
import { DEFAULT_ROLE } from '../common/constants';

@Injectable()
export class AuthService {
  constructor(
    private firebaseConfigService: FirebaseConfigService,
    private jwtService: JwtService,
    private configService: ConfigService<EnvironmentConfig>,
  ) {}

  async validateFirebaseToken(token: string): Promise<User> {
    try {
      const decodedToken = await this.firebaseConfigService
        .getAuth()
        .verifyIdToken(token);
      
      return {
        uid: decodedToken.uid,
        email: decodedToken.email || '',
        name: decodedToken.name,
        picture: decodedToken.picture,
        roles: decodedToken.roles || [DEFAULT_ROLE], // Default role
        emailVerified: decodedToken.email_verified || false,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  async generateJwtToken(user: User): Promise<string> {
    const payload = {
      sub: user.uid,
      email: user.email,
      roles: user.roles,
    };

    return this.jwtService.sign(payload, {
      secret: this.configService.get('jwt.secret', { infer: true }),
      expiresIn: this.configService.get('jwt.expiresIn', { infer: true }),
    });
  }

  async validateJwtToken(token: string): Promise<User> {
    try {
      const payload = this.jwtService.verify(token, {
        secret: this.configService.get('jwt.secret', { infer: true }),
      });

      return {
        uid: payload.sub,
        email: payload.email,
        roles: payload.roles,
        name: payload.name,
        picture: payload.picture,
        emailVerified: payload.emailVerified,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid JWT token');
    }
  }
}
