import { Module } from '@nestjs/common';
import { DoctorsModule } from './doctors/doctors.module';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AppointmentsModule } from './appointments/appointments.module';
import { AvailabilityModule } from './availability/availability.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DoctorsModule,
    AuthModule,
    PrismaModule,
    AppointmentsModule,
    AvailabilityModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AppModule {}
