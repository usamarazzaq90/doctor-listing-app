import {
  Controller,
  Get,
  UseGuards,
  Request,
  Post,
  Body,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AppointmentsService } from './appointments.service';
import { log } from 'console';

@Controller('appointments')
export class AppointmentsController {
  constructor(public appointmentService: AppointmentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Request() req,
    @Body() body: { doctorId: number; date: string; timeSlot: string },
  ) {
    log(req.user);
    const userId = req.user.userId;
    return this.appointmentService.createAppointment(userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  findUserAppointments(@Request() req) {
    const userId = req.user.userId;
    // console.log(userId);
    return this.appointmentService.findMyAppointments(userId);
  }
}
