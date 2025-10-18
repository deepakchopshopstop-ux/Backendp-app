export enum Environment {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  PRODUCTION = 'production',
  TEST = 'test',
}

export interface EnvironmentConfig {
  port: number;
  nodeEnv: Environment;
  firebase: {
    projectId: string;
    privateKey: string;
    clientEmail: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
  cors: {
    origin: string[];
    credentials: boolean;
  };
}

export const getEnvironmentConfig = (): EnvironmentConfig => {
  const nodeEnv = (process.env.NODE_ENV as Environment) || Environment.DEVELOPMENT;

  const baseConfig = {
    port: parseInt(process.env.PORT || '3000', 10),
    nodeEnv,
    firebase: {
      projectId: process.env.FIREBASE_PROJECT_ID || '',
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || '',
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL || '',
    },
    jwt: {
      secret: process.env.JWT_SECRET || 'your-secret-key',
      expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    },
    cors: {
      origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
      credentials: true,
    },
  };

  switch (nodeEnv) {
    case Environment.DEVELOPMENT:
      return {
        ...baseConfig,
        cors: {
          origin: ['http://localhost:3000', 'http://localhost:3001'],
          credentials: true,
        },
      };

    case Environment.STAGING:
      return {
        ...baseConfig,
        cors: {
          origin: process.env.CORS_ORIGIN?.split(',') || ['https://staging.yourdomain.com'],
          credentials: true,
        },
      };

    case Environment.PRODUCTION:
      return {
        ...baseConfig,
        cors: {
          origin: process.env.CORS_ORIGIN?.split(',') || ['https://yourdomain.com'],
          credentials: true,
        },
      };

    case Environment.TEST:
      return {
        ...baseConfig,
        port: 3001,
        jwt: {
          secret: 'test-secret',
          expiresIn: '1h',
        },
      };

    default:
      return baseConfig;
  }
};
