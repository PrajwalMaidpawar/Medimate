'use client';

import React, { useState } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast, Dialog } from '@/components/ui';
import {
  Calendar,
  Clock,
  Filter,
  Video,
  MapPin,
  Star,
  Plus,
  History,
  XCircle
} from 'lucide-react';

export default function AppointmentsPage() {
  const { activeMember, appointments, bookAppointment, cancelAppointment } = useMediMate();
  
  // States
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<{
    name: string;
    specialty: string;
    experience: string;
    location: string;
    fee: string;
    rating: number;
    slots: string[];
  } | null>(null);
  
  const [selectedDate, setSelectedDate] = useState('2026-07-05');
  const [selectedTime, setSelectedTime] = useState('09:00 AM');
  const [selectedConsultType, setSelectedConsultType] = useState<'Online Video' | 'In-Person Visit'>('In-Person Visit');
  const [appointmentNotes, setAppointmentNotes] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter lists
  const memberAppointments = appointments.filter(a => a.memberId === activeMember.id);
  const upcomingApts = memberAppointments.filter(a => a.status === 'Upcoming');
  const pastApts = memberAppointments.filter(a => a.status === 'Completed' || a.status === 'Cancelled');

  const specialties = ['All', 'Family Medicine', 'Cardiology', 'Pediatrics', 'Allergy & Immunology', 'Endocrinology'];

  const doctorsList = [
    {
      name: 'Dr. Rajesh Mehta',
      specialty: 'Family Medicine',
      experience: '14 years',
      location: 'Suite 300, Max Medical Centre, Noida Sector 62',
      fee: '₹500',
      rating: 4.9,
      slots: ['09:00 AM', '10:30 AM', '02:00 PM']
    },
    {
      name: 'Dr. Sunita Rao',
      specialty: 'Cardiology',
      experience: '11 years',
      location: 'Fortis Escorts Heart Institute, Okhla, Suite 104',
      fee: '₹1,200',
      rating: 5.0,
      slots: ['11:30 AM', '03:15 PM', '04:30 PM']
    },
    {
      name: 'Dr. Alok Sen',
      specialty: 'Pediatrics',
      experience: '9 years',
      location: 'Ananda Kids Pediatrics Care, Sector 50, Noida',
      fee: '₹600',
      rating: 4.9,
      slots: ['01:00 PM', '02:15 PM', '03:30 PM']
    },
    {
      name: 'Dr. Vivek Gupta',
      specialty: 'Allergy & Immunology',
      experience: '12 years',
      location: 'Apollo Clinic, Building B, Indirapuram',
      fee: '₹800',
      rating: 4.7,
      slots: ['10:00 AM', '11:15 AM', '03:00 PM']
    },
    {
      name: 'Dr. Priyan Sharma',
      specialty: 'Endocrinology',
      experience: '15 years',
      location: 'Diabetes & Thyroid Clinic, Sector 18, Noida',
      fee: '₹700',
      rating: 4.8,
      slots: ['09:30 AM', '10:45 AM', '02:30 PM']
    }
  ];

  // Apply filters
  const filteredDoctors = doctorsList.filter(doc => {
    const matchSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchSpecialty;
  });

  const handleOpenBooking = (doctor: typeof doctorsList[0]) => {
    setSelectedDoctor(doctor);
    setSelectedTime(doctor.slots[0]);
    setIsBookingModalOpen(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedDoctor) return;

    bookAppointment({
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: selectedDate,
      time: selectedTime,
      type: selectedConsultType,
      location: selectedConsultType === 'Online Video' ? 'MediMate Telehealth Platform' : selectedDoctor.location,
      fee: selectedDoctor.fee,
      rating: selectedDoctor.rating,
      notes: appointmentNotes
    });

    setIsBookingModalOpen(false);
    setAppointmentNotes('');
    setToastMessage(`Appointment booked with ${selectedDoctor.name} successfully.`);
  };

  const handleCancelApt = (id: string, name: string) => {
    cancelAppointment(id);
    setToastMessage(`Appointment with ${name} was cancelled.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Doctor Appointments</h1>
          <p className="text-sm text-slate-500 mt-1">
            Book virtual or physical consults with your primary care specialists.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Directory Filters & Doctor Cards */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Filters header */}
          <Card>
            <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-50">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-slate-400" />
                <span>Specialty Filter</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex flex-wrap gap-2">
              {specialties.map(spec => (
                <button
                  key={spec}
                  onClick={() => setSelectedSpecialty(spec)}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition ${
                    selectedSpecialty === spec
                      ? 'bg-teal-50 border-teal-300 text-teal-900'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Doctors list cards */}
          <div className="space-y-4">
            {filteredDoctors.map((doc, idx) => (
              <Card key={idx} className="hover-lift">
                <CardContent className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">{doc.name}</h3>
                      <span className="text-[10px] font-bold bg-teal-50 border border-teal-150 px-2 py-0.5 rounded text-teal-800">
                        {doc.specialty}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 space-y-1">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-450 shrink-0" />
                        <span>{doc.location}</span>
                      </p>
                      <p className="font-medium text-slate-400">Experience: {doc.experience} &bull; Consultation Fee: {doc.fee}</p>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-amber-500 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 shrink-0 text-amber-500" />
                      <span>{doc.rating} Rating</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 justify-end items-end shrink-0">
                    <p className="text-[10px] text-slate-400 font-mono">Available slots today</p>
                    <button
                      onClick={() => handleOpenBooking(doc)}
                      className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2 rounded-lg text-xs transition cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Book Consultation
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Side: Appointment schedules */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Upcoming Schedule */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Upcoming Consults</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {upcomingApts.length === 0 ? (
                <div className="text-center py-6">
                  <Calendar className="w-8 h-8 text-slate-350 mx-auto mb-1.5" />
                  <p className="text-slate-500 text-xs font-semibold">No appointments scheduled.</p>
                </div>
              ) : (
                upcomingApts.map(apt => (
                  <div key={apt.id} className="border border-slate-150 rounded-xl p-4 space-y-3 bg-slate-50/40">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{apt.doctorName}</h4>
                        <span className="text-[9px] text-primary-600 font-bold block mt-0.5 capitalize">{apt.specialty}</span>
                      </div>
                      <button
                        onClick={() => handleCancelApt(apt.id, apt.doctorName)}
                        className="text-[10px] text-rose-600 font-bold hover:underline cursor-pointer flex items-center gap-0.5"
                        title="Cancel appointment"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex gap-2 text-[10px] font-bold text-slate-650">
                      <span className="bg-white border border-slate-200 px-2 py-0.5 rounded flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" /> {apt.date}
                      </span>
                      <span className="bg-white border border-slate-200 px-2 py-0.5 rounded flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" /> {apt.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                      {apt.type === 'Online Video' ? (
                        <>
                          <Video className="w-3.5 h-3.5 text-teal-600" />
                          <span>Telehealth Call</span>
                        </>
                      ) : (
                        <>
                          <MapPin className="w-3.5 h-3.5 text-primary-600" />
                          <span className="truncate">{apt.location}</span>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Past/History Consults */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle className="flex items-center gap-1.5">
                <Clock className="w-4.5 h-4.5 text-slate-400" />
                <span>Past History</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 divide-y divide-slate-100">
              {pastApts.length === 0 ? (
                <div className="text-center py-4 text-xs text-slate-500 font-medium">
                  No past consultations recorded.
                </div>
              ) : (
                pastApts.map(apt => (
                  <div key={apt.id} className="p-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-850">{apt.doctorName}</p>
                      <p className="text-[10px] text-slate-400">{apt.date} &bull; {apt.specialty}</p>
                    </div>
                    <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
                      apt.status === 'Completed' ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Dialog Modal */}
      {selectedDoctor && (
        <Dialog
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          title={`Book consultation with ${selectedDoctor.name}`}
          description={selectedDoctor.specialty}
        >
          <div className="space-y-4 text-xs">
            {/* Consultation Type */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Consultation Type</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedConsultType('In-Person Visit')}
                  className={`flex-1 py-2 rounded-lg border font-semibold cursor-pointer transition text-center ${
                    selectedConsultType === 'In-Person Visit' ? 'bg-teal-50 border-teal-300 text-teal-900' : 'bg-white border-slate-200 text-slate-650'
                  }`}
                >
                  In-Person Visit ({selectedDoctor.fee})
                </button>
                <button
                  onClick={() => setSelectedConsultType('Online Video')}
                  className={`flex-1 py-2 rounded-lg border font-semibold cursor-pointer transition text-center ${
                    selectedConsultType === 'Online Video' ? 'bg-teal-50 border-teal-300 text-teal-900' : 'bg-white border-slate-200 text-slate-655'
                  }`}
                >
                  Online Video ({selectedDoctor.fee})
                </button>
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Select Appointment Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Select Time Slot</label>
              <div className="flex gap-2">
                {selectedDoctor.slots.map(t => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`flex-1 py-1.5 rounded-lg border font-semibold cursor-pointer transition ${
                      selectedTime === t ? 'bg-teal-50 border-teal-300 text-teal-900' : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Symptom notes (optional)</label>
              <textarea
                value={appointmentNotes}
                onChange={(e) => setAppointmentNotes(e.target.value)}
                placeholder="e.g. Follow-up on recent blood test report."
                rows={2}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(false)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 font-semibold rounded-lg text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 font-semibold text-white rounded-lg cursor-pointer transition"
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        </Dialog>
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
