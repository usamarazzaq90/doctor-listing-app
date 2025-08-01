'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Doctor, DoctorAvailability, AppointmentFormData } from '@/types';
import { appointmentsApi } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const appointmentSchema = z.object({
  doctorId: z.number(),
  date: z.string().min(1, 'Date is required'),
  timeSlot: z.string().min(1, 'Time slot is required'),
});

interface AppointmentFormProps {
  doctor: Doctor;
  availability: DoctorAvailability[];
  onSuccess?: () => void;
}

export function AppointmentForm({ doctor, availability, onSuccess }: AppointmentFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      doctorId: doctor.id,
      date: '',
      timeSlot: '',
    },
  });

  // Get available time slots for selected date
  const getAvailableSlots = (date: string) => {
    const dateAvailability = availability.filter(
      (slot) => slot.date.split('T')[0] === date
    );
    return dateAvailability.map((slot) => slot.timeSlot);
  };

  // Get all unique dates from availability
  const availableDates = [...new Set(availability.map((slot) => slot.date.split('T')[0]))].sort();

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      setIsLoading(true);
      await appointmentsApi.createAppointment(data);
      setIsSuccess(true);
      onSuccess?.();
    } catch (error) {
      console.error('Failed to create appointment:', error);
      alert('Failed to create appointment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Appointment Booked Successfully!
            </h3>
            <p className="text-gray-600">
              Your appointment with Dr. {doctor.name} has been confirmed.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Book Appointment with Dr. {doctor.name}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Date Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Date
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {availableDates.map((date) => (
                <button
                  key={date}
                  type="button"
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedTimeSlot('');
                    setValue('date', date);
                    setValue('timeSlot', '');
                  }}
                  className={`p-3 text-sm border rounded-lg transition-all duration-200 ${
                    selectedDate === date
                      ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                  }`}
                >
                  {formatDate(date)}
                </button>
              ))}
            </div>
            {errors.date && (
              <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
            )}
          </div>

          {/* Time Slot Selection */}
          {selectedDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Time Slot
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {getAvailableSlots(selectedDate).map((timeSlot) => (
                  <button
                    key={timeSlot}
                    type="button"
                    onClick={() => {
                      setSelectedTimeSlot(timeSlot);
                      setValue('timeSlot', timeSlot);
                    }}
                    className={`p-3 text-sm border rounded-lg transition-all duration-200 flex items-center space-x-1 ${
                      selectedTimeSlot === timeSlot
                        ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span>{timeSlot}</span>
                  </button>
                ))}
              </div>
              {errors.timeSlot && (
                <p className="mt-1 text-sm text-red-600">{errors.timeSlot.message}</p>
              )}
            </div>
          )}

          {/* Hidden inputs for form validation */}
          <input type="hidden" {...register('date')} />
          <input type="hidden" {...register('timeSlot')} />
          <input type="hidden" {...register('doctorId')} />

          <Button
            type="submit"
            className="w-full"
            isLoading={isLoading}
            disabled={!selectedDate || !selectedTimeSlot}
          >
            Book Appointment
          </Button>
        </form>
      </CardContent>
    </Card>
  );
} 