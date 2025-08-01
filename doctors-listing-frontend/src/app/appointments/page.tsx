'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Appointment } from '@/types';
import { appointmentsApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner, FullPageLoader } from '@/components/ui/LoadingSpinner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Calendar, Clock, User, Mail, AlertCircle } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function AppointmentsPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) return;
    
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    fetchAppointments();
  }, [isAuthenticated, authLoading, router]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await appointmentsApi.getUserAppointments();
      setAppointments(data);
    } catch (error: any) {
      setError(error.message || 'Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return <FullPageLoader text="Checking authentication..." />;
  }

  if (!isAuthenticated) {
    return <FullPageLoader text="Redirecting to login..." />;
  }

  if (loading) {
    return <FullPageLoader text="Loading your appointments..." />;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Appointments</h1>
          <p className="text-gray-600">
            View and manage your upcoming and past appointments
          </p>
        </div>

        {error ? (
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Appointments</h2>
                <p className="text-gray-600 mb-6">{error}</p>
                <Button onClick={fetchAppointments}>Try Again</Button>
              </div>
            </CardContent>
          </Card>
        ) : appointments.length > 0 ? (
          <div className="space-y-6">
            {appointments.map((appointment) => (
              <Card key={appointment.id} className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">
                          Dr. {appointment.doctor.name}
                        </CardTitle>
                        <p className="text-gray-600">{appointment.doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Appointment ID</div>
                      <div className="font-mono text-sm">#{appointment.id}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Date</div>
                        <div className="text-sm text-gray-600">
                          {formatDate(appointment.date)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Time</div>
                        <div className="text-sm text-gray-600">
                          {appointment.timeSlot}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">Doctor Email</div>
                        <div className="text-sm text-gray-600">
                          {appointment.doctor.email}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12">
              <div className="text-center">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No Appointments Found
                </h3>
                <p className="text-gray-600 mb-6">
                  You haven't booked any appointments yet. Start by finding a doctor.
                </p>
                <Link href="/doctors">
                  <Button>Find Doctors</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
} 