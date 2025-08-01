'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Doctor, DoctorAvailability } from '@/types';
import { doctorsApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { AppointmentForm } from '@/components/AppointmentForm';
import { LoadingSpinner, FullPageLoader } from '@/components/ui/LoadingSpinner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Mail, Calendar, Clock, AlertCircle } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function DoctorDetailPage() {
  const params = useParams();
  const { isAuthenticated } = useAuth();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [availability, setAvailability] = useState<DoctorAvailability[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const doctorId = Number(params.id);

  useEffect(() => {
    if (doctorId) {
      fetchDoctorData();
    }
  }, [doctorId]);

  const fetchDoctorData = async () => {
    try {
      setLoading(true);
      setError('');
      const [doctorData, availabilityData] = await Promise.all([
        doctorsApi.getDoctorById(doctorId),
        doctorsApi.getDoctorAvailability(doctorId),
      ]);
      setDoctor(doctorData);
      setAvailability(availabilityData);
    } catch (error: any) {
      setError(error.message || 'Failed to fetch doctor information');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <FullPageLoader text="Loading doctor information..." />;
  }

  if (error || !doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Doctor</h2>
          <p className="text-gray-600 mb-6">{error || 'Doctor not found'}</p>
          <div className="space-y-2">
            <Link href="/doctors">
              <Button className="w-full">Back to Doctors</Button>
            </Link>
            <Button variant="outline" onClick={fetchDoctorData} className="w-full">
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Group availability by date
  const availabilityByDate = availability.reduce((acc, slot) => {
    const date = slot.date.split('T')[0];
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(slot);
    return acc;
  }, {} as Record<string, DoctorAvailability[]>);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/doctors" className="text-blue-600 hover:text-blue-700 transition-colors">
            ← Back to Doctors
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Information */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Dr. {doctor.name}</CardTitle>
                    <p className="text-lg text-gray-600">{doctor.specialty}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{doctor.email}</span>
                  </div>
                </div>

                {/* Availability Calendar */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Available Time Slots</span>
                  </h3>
                  
                  {Object.keys(availabilityByDate).length > 0 ? (
                    <div className="space-y-4">
                      {Object.entries(availabilityByDate)
                        .sort(([a], [b]) => a.localeCompare(b))
                        .map(([date, slots]) => (
                          <div key={date} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                            <h4 className="font-medium text-gray-900 mb-2">
                              {formatDate(date)}
                            </h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                              {slots.map((slot) => (
                                <div
                                  key={slot.id}
                                  className="flex items-center space-x-1 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded hover:bg-gray-100 transition-colors"
                                >
                                  <Clock className="w-3 h-3" />
                                  <span>{slot.timeSlot}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No availability found for this doctor</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Section */}
          <div className="lg:col-span-1">
            {isAuthenticated ? (
              availability.length > 0 ? (
                <AppointmentForm
                  doctor={doctor}
                  availability={availability}
                  onSuccess={() => {
                    // Optionally refresh availability or show success message
                  }}
                />
              ) : (
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No Available Slots
                      </h3>
                      <p className="text-gray-600">
                        This doctor currently has no available appointment slots.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            ) : (
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Sign in to Book
                    </h3>
                    <p className="text-gray-600 mb-4">
                      You need to be signed in to book an appointment with this doctor.
                    </p>
                    <div className="space-y-2">
                      <Link href="/login">
                        <Button className="w-full">Sign In</Button>
                      </Link>
                      <Link href="/register">
                        <Button variant="outline" className="w-full">
                          Create Account
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 