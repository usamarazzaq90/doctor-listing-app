import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // --- USERS (Patients) ---
  const users = await prisma.user.createMany({
    data: [
      { name: 'Ali Raza', email: 'ali@example.com', password: '123456' },
      { name: 'Ayesha Khan', email: 'ayesha@example.com', password: '123456' },
      { name: 'Umar Javed', email: 'umar@example.com', password: '123456' },
      { name: 'Fatima Zahra', email: 'fatima@example.com', password: '123456' },
      { name: 'Bilal Aslam', email: 'bilal@example.com', password: '123456' },
    ],
  });

  // --- DOCTORS ---
  const doctorsData = [
    {
      name: 'Dr. Amna Tariq',
      specialty: 'Cardiologist',
      email: 'amna.tariq@hospital.com',
    },
    {
      name: 'Dr. Zain Ahmad',
      specialty: 'Dermatologist',
      email: 'zain.ahmad@clinic.com',
    },
    {
      name: 'Dr. Asma Naveed',
      specialty: 'Pediatrician',
      email: 'asma.naveed@medcenter.com',
    },
    {
      name: 'Dr. Hassan Javed',
      specialty: 'Neurologist',
      email: 'hassan.javed@neuro.com',
    },
    {
      name: 'Dr. Sara Malik',
      specialty: 'Dentist',
      email: 'sara.malik@dentalcare.com',
    },
    {
      name: 'Dr. Hamza Ali',
      specialty: 'Orthopedic',
      email: 'hamza.ali@boneclinic.com',
    },
    {
      name: 'Dr. Mariam Shahid',
      specialty: 'ENT Specialist',
      email: 'mariam.shahid@entclinic.com',
    },
    {
      name: 'Dr. Usman Farooq',
      specialty: 'Ophthalmologist',
      email: 'usman.farooq@eyeclinic.com',
    },
    {
      name: 'Dr. Rabia Yousaf',
      specialty: 'Gynecologist',
      email: 'rabia.yousaf@womenhealth.com',
    },
    {
      name: 'Dr. Noman Iqbal',
      specialty: 'Psychiatrist',
      email: 'noman.iqbal@mindcare.com',
    },
    {
      name: 'Dr. Saima Baig',
      specialty: 'Cardiologist',
      email: 'saima.baig@heartcenter.com',
    },
    {
      name: 'Dr. Taha Rehman',
      specialty: 'Oncologist',
      email: 'taha.rehman@cancercenter.com',
    },
    {
      name: 'Dr. Hina Sheikh',
      specialty: 'Nephrologist',
      email: 'hina.sheikh@kidneycare.com',
    },
    {
      name: 'Dr. Salman Qureshi',
      specialty: 'Pulmonologist',
      email: 'salman.qureshi@lungclinic.com',
    },
    {
      name: 'Dr. Mehwish Tariq',
      specialty: 'Endocrinologist',
      email: 'mehwish.tariq@endoclinic.com',
    },
    {
      name: 'Dr. Danish Ali',
      specialty: 'Urologist',
      email: 'danish.ali@urologycenter.com',
    },
    {
      name: 'Dr. Sana Ahmed',
      specialty: 'Rheumatologist',
      email: 'sana.ahmed@jointclinic.com',
    },
    {
      name: 'Dr. Adnan Sheikh',
      specialty: 'Gastroenterologist',
      email: 'adnan.sheikh@gutcare.com',
    },
    {
      name: 'Dr. Shazia Noor',
      specialty: 'Hematologist',
      email: 'shazia.noor@bloodclinic.com',
    },
    {
      name: 'Dr. Kashif Raza',
      specialty: 'Surgeon',
      email: 'kashif.raza@surgeonpak.com',
    },
  ];

  const doctors = await Promise.all(
    doctorsData.map((doctor) =>
      prisma.doctor.create({
        data: doctor,
      }),
    ),
  );

  // --- DOCTOR AVAILABILITY (2 slots per doctor) ---
  const availabilityPromises: any = [];
  for (const doctor of doctors) {
    availabilityPromises.push(
      prisma.doctorAvailability.create({
        data: {
          doctorId: doctor.id,
          date: new Date('2025-08-01T10:00:00Z'),
          timeSlot: '10:00 AM - 11:00 AM',
        },
      }),
      prisma.doctorAvailability.create({
        data: {
          doctorId: doctor.id,
          date: new Date('2025-08-01T11:00:00Z'),
          timeSlot: '11:00 AM - 12:00 PM',
        },
      }),
    );
  }
  await Promise.all(availabilityPromises);

  // --- APPOINTMENTS (10 static/random appointments)
  await prisma.appointment.createMany({
    data: [
      {
        userId: 1,
        doctorId: 1,
        date: new Date('2025-08-01T10:00:00Z'),
        timeSlot: '10:00 AM - 11:00 AM',
      },
      {
        userId: 2,
        doctorId: 2,
        date: new Date('2025-08-01T11:00:00Z'),
        timeSlot: '11:00 AM - 12:00 PM',
      },
      {
        userId: 3,
        doctorId: 3,
        date: new Date('2025-08-01T10:00:00Z'),
        timeSlot: '10:00 AM - 11:00 AM',
      },
      {
        userId: 4,
        doctorId: 4,
        date: new Date('2025-08-01T11:00:00Z'),
        timeSlot: '11:00 AM - 12:00 PM',
      },
      {
        userId: 5,
        doctorId: 5,
        date: new Date('2025-08-01T10:00:00Z'),
        timeSlot: '10:00 AM - 11:00 AM',
      },
      {
        userId: 1,
        doctorId: 6,
        date: new Date('2025-08-01T11:00:00Z'),
        timeSlot: '11:00 AM - 12:00 PM',
      },
      {
        userId: 2,
        doctorId: 7,
        date: new Date('2025-08-01T10:00:00Z'),
        timeSlot: '10:00 AM - 11:00 AM',
      },
      {
        userId: 3,
        doctorId: 8,
        date: new Date('2025-08-01T11:00:00Z'),
        timeSlot: '11:00 AM - 12:00 PM',
      },
      {
        userId: 4,
        doctorId: 9,
        date: new Date('2025-08-01T10:00:00Z'),
        timeSlot: '10:00 AM - 11:00 AM',
      },
      {
        userId: 5,
        doctorId: 10,
        date: new Date('2025-08-01T11:00:00Z'),
        timeSlot: '11:00 AM - 12:00 PM',
      },
    ],
  });

  console.log('✅ Seed complete with real-world values.');
}

main()
  .catch((err) => {
    console.error('❌ Error during seed:', err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
