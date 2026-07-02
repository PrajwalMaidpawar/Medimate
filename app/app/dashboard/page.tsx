'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast } from '@/components/ui';
import {
  Activity,
  Heart,
  Droplet,
  Calendar,
  FileText,
  Pill,
  Check,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Stethoscope
} from 'lucide-react';

export default function DashboardPage() {
  const { activeMember, reports, medications, appointments, vitalsHistory, toggleMedicationLog } = useMediMate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Get active member's data
  const memberReports = reports.filter(r => r.memberId === activeMember.id);
  const memberMeds = medications.filter(m => m.memberId === activeMember.id && m.active);
  const memberAppointments = appointments.filter(a => a.memberId === activeMember.id && a.status === 'Upcoming');
  
  // Sort vitals history and get latest
  const memberVitals = vitalsHistory.filter(v => v.memberId === activeMember.id);
  const latestVitals = memberVitals.length > 0 
    ? memberVitals[memberVitals.length - 1] 
    : { bpSystolic: 120, bpDiastolic: 80, sugar: 90, weight: activeMember.weight, hydration: 1200, heartRate: 72 };

  // Calculate today's date formatted
  const todayDateStr = new Date().toISOString().split('T')[0];

  // Helper for medicine checks
  const handleMedToggle = (medId: string, timeOfDay: 'morning' | 'afternoon' | 'night', currentTaken: boolean) => {
    toggleMedicationLog(medId, todayDateStr, timeOfDay, !currentTaken);
    setToastMessage(`Medication marked as ${!currentTaken ? 'TAKEN' : 'SKIPPED'}.`);
  };

  // Custom AI Health Insights based on active member
  const getAIInsights = () => {
    switch (activeMember.id) {
      case 'pooja':
        return [
          {
            type: 'warning',
            text: 'Your Vitamin D level is slightly low (22 ng/mL). Try to take your Zincovit multivitamin daily after food and spend 10-15 minutes in morning sunlight.'
          },
          {
            type: 'info',
            text: 'No medication drug interactions detected. You are safe to use your Asthalin rescue inhaler if asthma symptoms flare up.'
          }
        ];
      case 'savitri':
        return [
          {
            type: 'critical',
            text: 'Hypertension Watch: Your blood pressure readings are averaging 135/84 mmHg. Ensure Telma 40 is taken before breakfast. Limit sodium intake today.'
          },
          {
            type: 'warning',
            text: 'Fasting glucose was slightly elevated (118 mg/dL) on your last lipid panel. Monitor carbohydrate intake ahead of your July 15th Cardiology checkup.'
          }
        ];
      case 'ananya':
        return [
          {
            type: 'info',
            text: 'Eczema management: Apply Desowen lotion in a thin layer. Ensure Ananya takes warm, short baths and uses fragrance-free moisturizers.'
          }
        ];
      default:
        return [
          {
            type: 'info',
            text: 'All recorded vitals are within standard target ranges. Maintain hydration and moderate exercise levels.'
          }
        ];
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {activeMember.name}</h1>
          <p className="text-sm text-slate-500 mt-1">Here is a summary of your health profile and daily schedules.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-lg shadow-xs">
          <span className="w-2 h-2 rounded-full bg-teal-500" />
          <span>Last Vitals Recorded: Today, 8:30 AM</span>
        </div>
      </div>

      {/* Vitals Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Blood Pressure */}
        <Card className="hover-lift">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Blood Pressure</span>
              <p className="text-2xl font-extrabold text-slate-900">
                {latestVitals.bpSystolic}/{latestVitals.bpDiastolic}
              </p>
              <p className="text-[10px] text-slate-500 flex items-center gap-1">
                <span className={latestVitals.bpSystolic >= 130 ? 'text-rose-500 font-bold' : 'text-emerald-500 font-medium'}>
                  {latestVitals.bpSystolic >= 130 ? 'High-Normal' : 'Optimal'}
                </span>
                <span>mmHg</span>
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center border border-rose-100 text-rose-500">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
          </CardContent>
        </Card>

        {/* Blood Sugar */}
        <Card className="hover-lift">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Blood Glucose</span>
              <p className="text-2xl font-extrabold text-slate-900">{latestVitals.sugar} <span className="text-xs font-normal text-slate-400">mg/dL</span></p>
              <p className="text-[10px] text-slate-500 flex items-center gap-1">
                <span className={latestVitals.sugar >= 105 ? 'text-rose-500 font-bold' : 'text-emerald-500 font-medium'}>
                  {latestVitals.sugar >= 105 ? 'Elevated' : 'Normal Fasting'}
                </span>
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100 text-amber-500">
              <Activity className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        {/* Heart Rate */}
        <Card className="hover-lift">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Heart Rate</span>
              <p className="text-2xl font-extrabold text-slate-900">{latestVitals.heartRate} <span className="text-xs font-normal text-slate-400">bpm</span></p>
              <p className="text-[10px] text-slate-500 flex items-center gap-1">
                <span className="text-emerald-500 font-medium">Resting</span>
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center border border-teal-100 text-teal-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        {/* Hydration */}
        <Card className="hover-lift">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Water Intake</span>
              <p className="text-2xl font-extrabold text-slate-900">{latestVitals.hydration} <span className="text-xs font-normal text-slate-400">ml</span></p>
              <p className="text-[10px] text-slate-500">Target: 2000 ml</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100 text-blue-500">
              <Droplet className="w-5 h-5 fill-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Checklist & Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Daily Medicine Checklist & AI Insights */}
        <div className="lg:col-span-8 space-y-6">
          {/* Today's Medications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-4">
              <div>
                <CardTitle>Today&apos;s Medications</CardTitle>
                <CardDescription>Log your morning, afternoon, and night dosages.</CardDescription>
              </div>
              <Link 
                href="/app/medicines" 
                className="text-xs font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                Manage Pills <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </CardHeader>
            <CardContent className="p-6">
              {memberMeds.length === 0 ? (
                <div className="text-center py-8">
                  <Pill className="w-10 h-10 text-slate-350 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm font-medium">No active medications logged.</p>
                  <Link href="/app/medicines" className="text-xs text-primary-600 font-semibold hover:underline mt-1 block">
                    Upload prescription or add medication
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {memberMeds.map((med) => {
                    return (
                      <div
                        key={med.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between border border-slate-100 rounded-xl p-4 gap-4 bg-slate-50/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-primary-600">
                            <Pill className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{med.name}</h4>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              Dosage: {med.dosage} &bull; {med.foodRelation !== 'any' ? `${med.foodRelation} food` : 'any time'}
                            </p>
                          </div>
                        </div>

                        {/* Timing Logs */}
                        <div className="flex gap-2">
                          {Object.entries(med.timing).map(([time, active]) => {
                            if (!active) return null;
                            const timeKey = time as 'morning' | 'afternoon' | 'night';
                            const isTaken = med.logs.some(l => l.date === todayDateStr && l.timeOfDay === timeKey && l.taken);

                            return (
                              <button
                                key={timeKey}
                                onClick={() => handleMedToggle(med.id, timeKey, isTaken)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition ${
                                  isTaken
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                                }`}
                              >
                                {isTaken && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                                <span className="capitalize">{timeKey}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* AI Clinical Insights */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>AI Health Insights</CardTitle>
              <CardDescription>Clinical reminders and warnings generated from your records.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {getAIInsights().map((insight, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 p-3.5 rounded-xl border text-xs leading-relaxed ${
                    insight.type === 'critical'
                      ? 'bg-rose-50 border-rose-100 text-rose-800'
                      : insight.type === 'warning'
                      ? 'bg-amber-50 border-amber-100 text-amber-800'
                      : 'bg-blue-50 border-blue-100 text-blue-800'
                  }`}
                >
                  <AlertTriangle className={`w-4 h-4 shrink-0 ${
                    insight.type === 'critical' ? 'text-rose-500' : insight.type === 'warning' ? 'text-amber-500' : 'text-blue-500'
                  }`} />
                  <div>
                    <span className="font-bold capitalize">{insight.type}: </span>
                    <span>{insight.text}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Quick Links, Appointments, Reports */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Link
                href="/app/symptoms"
                className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition text-center space-y-2 text-slate-800 cursor-pointer"
              >
                <Stethoscope className="w-5 h-5 text-primary-600" />
                <span className="text-[11px] font-bold">Check Symptoms</span>
              </Link>
              <Link
                href="/app/reports"
                className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition text-center space-y-2 text-slate-800 cursor-pointer"
              >
                <FileText className="w-5 h-5 text-primary-600" />
                <span className="text-[11px] font-bold">Upload Report</span>
              </Link>
            </CardContent>
          </Card>

          {/* Upcoming Consults */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-slate-50">
              <div>
                <CardTitle>Appointments</CardTitle>
              </div>
              <Link 
                href="/app/appointments" 
                className="text-xs font-semibold text-primary-600 hover:text-primary-700"
              >
                Book
              </Link>
            </CardHeader>
            <CardContent className="p-5">
              {memberAppointments.length === 0 ? (
                <div className="text-center py-4">
                  <Calendar className="w-8 h-8 text-slate-350 mx-auto mb-2" />
                  <p className="text-slate-500 text-xs font-medium">No upcoming consultations.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {memberAppointments.slice(0, 2).map((apt) => (
                    <div key={apt.id} className="border-l-3 border-primary-600 pl-3 py-1 space-y-1.5">
                      <p className="text-xs font-bold text-slate-900">{apt.doctorName}</p>
                      <p className="text-[11px] text-slate-500 font-medium capitalize">{apt.specialty} &bull; {apt.type}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-slate-100 font-bold px-2 py-0.5 rounded text-slate-700">
                          {apt.date}
                        </span>
                        <span className="text-[10px] bg-teal-50 font-bold px-2 py-0.5 rounded text-teal-800">
                          {apt.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-slate-50">
              <div>
                <CardTitle>Recent Reports</CardTitle>
              </div>
              <Link 
                href="/app/reports" 
                className="text-xs font-semibold text-primary-600 hover:text-primary-700"
              >
                All Reports
              </Link>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
              {memberReports.length === 0 ? (
                <div className="text-center py-4">
                  <FileText className="w-8 h-8 text-slate-350 mx-auto mb-2" />
                  <p className="text-slate-500 text-xs font-medium">No medical reports found.</p>
                </div>
              ) : (
                memberReports.slice(0, 2).map((rep) => (
                  <div key={rep.id} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate text-slate-900">{rep.title}</p>
                        <span className="text-[10px] text-slate-400">{rep.date}</span>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                      rep.status === 'Normal' 
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-150' 
                        : 'bg-rose-50 text-rose-800 border border-rose-150'
                    }`}>
                      {rep.status}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Toast Notifications */}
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
