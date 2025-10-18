import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { getEnvironmentConfig } from './environment.config';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      load: [getEnvironmentConfig],
      envFilePath: ['.env.local', '.env'],
    }),
  ],
  exports: [NestConfigModule],
})
export class ConfigModule {}
