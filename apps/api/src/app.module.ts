import { Module } from '@nestjs/common';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [],
  controllers: [AuthController, HealthController],
  providers: [AuthService],
})
export class AppModule {}
