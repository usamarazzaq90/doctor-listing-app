import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  // @UseGuards(JwtAuthGuard)
  @Get()
  getAllDoctors() {
    return this.doctorsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getDoctorById(@Param('id', ParseIntPipe) id: number) {
    return this.doctorsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/availability')
  getDoctorsAvailability(@Param('id', ParseIntPipe) id: number) {
    return this.doctorsService.getDoctorsAvailability(id);
  }
}
