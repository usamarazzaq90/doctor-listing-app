import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async createAppointment(userId: number, body: any) {
    const { doctorId, date, timeSlot } = body;

    // 1. Check if the selected availability actually exists
    const availability = await this.prisma.doctorAvailability.findFirst({
      where: {
        doctorId: doctorId,
        date: new Date(date),
        timeSlot: timeSlot,
      },
    });

    if (!availability) {
      throw new NotFoundException(
        'This availability does not exist for the selected doctor',
      );
    }
    // 2. Check if the appointment is already booked for this slot
    const existingAppointment = await this.prisma.appointment.findFirst({
      where: {
        doctorId: doctorId,
        date: new Date(date),
        timeSlot: timeSlot,
      },
    });

    if (existingAppointment) {
      throw new BadRequestException('This time slot is already booked');
    }

    // 3. Create appointment
    return this.prisma.appointment.create({
      data: {
        userId: userId,
        doctorId: doctorId,
        date: new Date(date),
        timeSlot: timeSlot,
      },
    });
  }

  async findMyAppointments(id: number) {
    const appointments = await this.prisma.appointment.findMany({
      where: {
        userId: id,
      },
      include: {
        doctor: true,
      },
    });
    // console.log({ userid: id }, appointments);

    if (!appointments.length) throw new NotFoundException('No appointments!');
    return appointments;
  }
}
