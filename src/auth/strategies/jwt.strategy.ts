import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';
import { User } from '../interfaces/user.interface';
import { EnvironmentConfig } from '../../config/environment.config';
import { DEFAULT_ROLE } from '../../common/constants';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private authService: AuthService,
    private configService: ConfigService<EnvironmentConfig>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('jwt.secret', { infer: true }),
    });
  }

  async validate(payload: any): Promise<User> {
    return {
      uid: payload.sub,
      email: payload.email,
      roles: payload.roles || [DEFAULT_ROLE],
      name: payload.name,
      picture: payload.picture,
      emailVerified: payload.emailVerified || false,
    };
  }
}
