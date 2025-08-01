import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DoctorsService {
  constructor(public prisma: PrismaService) {}
  private doctors = [
    { id: 1, name: 'Dr. Ayesha Ali', specialty: 'Cardiologist' },
    { id: 2, name: 'Dr. Imran Khan', specialty: 'Dermatologist' },
    { id: 3, name: 'Dr. Sana Raza', specialty: 'Neurologist' },
  ];

  findAll() {
    return this.prisma.doctor.findMany();
  }

  async findOne(id: number) {
    const doctor = await this.prisma.doctor.findUnique({
      where: {
        id,
      },
    });

    if (!doctor) throw new NotFoundException('Doctornot found!');

    return doctor;
  }

  async getDoctorsAvailability(id: number): Promise<any[]> {
    const availability = await this.prisma.doctorAvailability.findMany({
      where: {
        doctorId: id,
      },
    });

    if (!availability.length)
      throw new NotFoundException('No availability for this doctor');

    return availability;
  }
}
