import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AvailabilityService } from './availability.service';

@UseGuards(JwtAuthGuard)
@Controller('availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  @Post()
  async add(@Request() req, @Body() body: { date: string; timeSlot: string }) {
    const doctorId = req.user.doctorId; // make sure this is added to JWT payload
    return this.availabilityService.addAvailabilitySlot(
      doctorId,
      body.date,
      body.timeSlot,
    );
  }

  @Get('me')
  async getMine(@Request() req) {
    const doctorId = req.user.doctorId;
    return this.availabilityService.getDoctorAvailability(doctorId);
  }

  @Delete(':id')
  async delete(@Request() req, @Param('id') id: string) {
    const doctorId = req.user.doctorId;
    return this.availabilityService.deleteSlot(Number(id), doctorId);
  }
}
