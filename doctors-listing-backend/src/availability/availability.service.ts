import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AvailabilityService {
  constructor(private prisma: PrismaService) {}

  async addAvailabilitySlot(doctorId: number, date: string, timeSlot: string) {
    // Check if slot already exists
    const exists = await this.prisma.doctorAvailability.findFirst({
      where: {
        doctorId,
        date: new Date(date),
        timeSlot,
      },
    });

    if (exists) {
      throw new BadRequestException('This slot already exists.');
    }

    return this.prisma.doctorAvailability.create({
      data: {
        doctorId,
        date: new Date(date),
        timeSlot,
      },
    });
  }

  async getDoctorAvailability(doctorId: number) {
    return this.prisma.doctorAvailability.findMany({
      where: { doctorId },
    });
  }

  async deleteSlot(slotId: number, doctorId: number) {
    const slot = await this.prisma.doctorAvailability.findUnique({
      where: { id: slotId },
    });

    if (!slot || slot.doctorId !== doctorId) {
      throw new NotFoundException('Slot not found or unauthorized');
    }

    return this.prisma.doctorAvailability.delete({
      where: { id: slotId },
    });
  }
}
