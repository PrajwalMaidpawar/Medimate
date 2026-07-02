'use client';

import React, { useState } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast } from '@/components/ui';
import {
  Pill,
  Upload,
  Plus,
  Clock,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export default function MedicinesPage() {
  const { activeMember, medications, addMedication } = useMediMate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // OCR Scan States
  const [isScanning, setIsScanning] = useState(false);
  const [scannedMed, setScannedMed] = useState<{
    name: string;
    dosage: string;
    morning: boolean;
    afternoon: boolean;
    night: boolean;
    foodRelation: 'before' | 'after' | 'with' | 'any';
    duration: string;
    totalPills: number;
  } | null>(null);

  // Manual Add Form States
  const [newName, setNewName] = useState('');
  const [newDosage, setNewDosage] = useState('1 tablet');
  const [newMorning, setNewMorning] = useState(true);
  const [newAfternoon, setNewAfternoon] = useState(false);
  const [newNight, setNewNight] = useState(true);
  const [newFood, setNewFood] = useState<'before' | 'after' | 'with' | 'any'>('after');
  const [newDuration, setNewDuration] = useState('7 days');
  const [newTotalPills, setNewTotalPills] = useState(30);

  // Filter medicines
  const memberMeds = medications.filter(m => m.memberId === activeMember.id && m.active);

  const handleMockScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      // Auto-fill template from prescription
      setScannedMed({
        name: 'Amoxicillin 500mg',
        dosage: '1 capsule',
        morning: true,
        afternoon: false,
        night: true,
        foodRelation: 'after',
        duration: '10 days',
        totalPills: 20
      });
      setIsScanning(false);
      setToastMessage('Prescription script parsed. Please verify extracted pill details below.');
    }, 1500);
  };

  const handleAddScanned = () => {
    if (!scannedMed) return;
    addMedication({
      name: scannedMed.name,
      dosage: scannedMed.dosage,
      timing: {
        morning: scannedMed.morning,
        afternoon: scannedMed.afternoon,
        night: scannedMed.night
      },
      foodRelation: scannedMed.foodRelation,
      duration: scannedMed.duration,
      startDate: new Date().toISOString().split('T')[0],
      reminderStatus: true,
      active: true,
      refillReminder: false,
      pillsRemaining: scannedMed.totalPills,
      totalPills: scannedMed.totalPills
    });
    setScannedMed(null);
    setToastMessage('Amoxicillin added to active medication schedules.');
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    // Drug conflict checks for mock validation
    const hasConflict = memberMeds.some(m => {
      const lower = newName.toLowerCase();
      const existingLower = m.name.toLowerCase();
      return (
        (lower.includes('aspirin') && existingLower.includes('telma')) ||
        (lower.includes('ibuprofen') && existingLower.includes('telma'))
      );
    });

    if (hasConflict) {
      setToastMessage('Alert: Potential drug interaction detected. Review conflicts.');
    }

    addMedication({
      name: newName,
      dosage: newDosage,
      timing: {
        morning: newMorning,
        afternoon: newAfternoon,
        night: newNight
      },
      foodRelation: newFood,
      duration: newDuration,
      startDate: new Date().toISOString().split('T')[0],
      reminderStatus: true,
      active: true,
      refillReminder: false,
      pillsRemaining: newTotalPills,
      totalPills: newTotalPills
    });

    // Reset fields
    setNewName('');
    setNewDosage('1 tablet');
    setNewMorning(true);
    setNewAfternoon(false);
    setNewNight(true);
    setNewFood('after');
    setNewDuration('14 days');
    setNewTotalPills(30);
    setToastMessage(`${newName} successfully added to pill planner.`);
  };

  // Determine drug conflicts warnings
  const drugConflicts = () => {
    if (activeMember.id === 'savitri') {
      return [
        {
          severity: 'Critical' as const,
          pillA: 'Glycomet (Metformin)',
          pillB: 'Contrast Dye Imaging Agents',
          desc: 'Metformin must be temporarily suspended ahead of imaging procedures involving iodine dyes to prevent renal lactic acidosis.'
        }
      ];
    }
    if (activeMember.id === 'pooja') {
      return [
        {
          severity: 'Caution' as const,
          pillA: 'Asthalin (Salbutamol)',
          pillB: 'Non-Selective Beta-Blockers (e.g. Propranolol)',
          desc: 'Beta-blockers can cause bronchospasms and inhibit the rescue inhaler’s therapeutic airway dilation.'
        }
      ];
    }
    return [];
  };

  const conflicts = drugConflicts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Medication & Prescription Manager</h1>
        <p className="text-sm text-slate-500 mt-1">
          Scan prescription scripts to auto-schedule reminders, log inventory, and monitor drug interactions.
        </p>
      </div>

      {/* Drug Conflicts Screen Block */}
      {conflicts.length > 0 && (
        <Card className="border-rose-100 bg-rose-50/20">
          <CardContent className="p-4.5 flex gap-3 text-xs leading-normal">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <div className="space-y-1">
              <span className="font-bold text-rose-800 uppercase tracking-widest text-[10px]">
                Potential Drug Interaction Monitor
              </span>
              {conflicts.map((conflict, idx) => (
                <div key={idx} className="text-slate-700">
                  <p className="font-bold text-rose-950">
                    Conflict: {conflict.pillA} + {conflict.pillB} ({conflict.severity})
                  </p>
                  <p className="mt-0.5 text-slate-600">{conflict.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Active List & Inventory */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active List */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Active Medications ({memberMeds.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {memberMeds.length === 0 ? (
                <div className="text-center py-10">
                  <Pill className="w-10 h-10 text-slate-350 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm font-medium">No active medications scheduled.</p>
                  <p className="text-[10px] text-slate-400 mt-1">Use the right-hand form to schedule pills manually or scan a prescription.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {memberMeds.map(med => {
                    const lowStock = med.pillsRemaining <= 10 && med.totalPills > 1;
                    return (
                      <div
                        key={med.id}
                        className="border border-slate-150 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/30"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                            lowStock ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-teal-50 border-teal-100 text-teal-600'
                          }`}>
                            <Pill className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{med.name}</h4>
                            <p className="text-[10px] text-slate-500 mt-0.5">
                              {med.dosage} &bull; {med.foodRelation !== 'any' ? `${med.foodRelation} food` : 'any time'} &bull; Duration: {med.duration}
                            </p>
                            
                            {/* Inventory Counter */}
                            {med.totalPills > 1 && (
                              <div className="flex items-center gap-2 mt-2">
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                                  lowStock ? 'bg-rose-50 text-rose-700 border-rose-150 animate-pulse' : 'bg-slate-100 text-slate-650 border-slate-200'
                                }`}>
                                  {med.pillsRemaining} of {med.totalPills} left
                                </span>
                                {lowStock && (
                                  <span className="text-[9px] text-rose-600 font-bold uppercase tracking-wider">
                                    Refill recommended
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Timing labels */}
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-505">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <div className="flex gap-1.5">
                            {med.timing.morning && <span className="bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700">Morning</span>}
                            {med.timing.afternoon && <span className="bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700">Noon</span>}
                            {med.timing.night && <span className="bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700">Night</span>}
                            {!med.timing.morning && !med.timing.afternoon && !med.timing.night && (
                              <span className="bg-rose-50 border border-rose-100 px-2 py-0.5 rounded text-rose-800">As Needed</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Side: OCR prescription scan & Manual schedule form */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Prescription Scan OCR widget */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Scan Prescription (OCR)</CardTitle>
              <CardDescription>Scan standard clinical script sheets to schedule automatically.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isScanning ? (
                <div className="border border-dashed border-teal-200 bg-teal-50/20 rounded-xl p-5 text-center space-y-3">
                  <div className="w-9 h-9 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center mx-auto text-teal-600 animate-spin">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-slate-800">AI digitizing handwritten clinical parameters...</p>
                </div>
              ) : scannedMed ? (
                <div className="border border-teal-100 bg-teal-50/30 rounded-xl p-4 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-teal-600 block">Extracted Med Details</span>
                      <h4 className="text-sm font-bold text-slate-900 mt-1">{scannedMed.name}</h4>
                    </div>
                    <button 
                      onClick={() => setScannedMed(null)}
                      className="text-xs text-slate-455 hover:text-slate-600"
                    >
                      Clear
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-[10px] text-slate-400">Dosage</p>
                      <p className="font-semibold text-slate-800">{scannedMed.dosage}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">Duration</p>
                      <p className="font-semibold text-slate-800">{scannedMed.duration}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] text-slate-400">Timing</p>
                      <div className="flex gap-1.5 mt-1 font-bold">
                        {scannedMed.morning && <span className="bg-white border border-teal-250 px-2 py-0.5 rounded text-[10px] text-teal-800">Morning</span>}
                        {scannedMed.night && <span className="bg-white border border-teal-250 px-2 py-0.5 rounded text-[10px] text-teal-800">Night</span>}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleAddScanned}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg text-xs transition cursor-pointer"
                  >
                    Confirm & Add to Reminders
                  </button>
                </div>
              ) : (
                <div
                  onClick={handleMockScan}
                  className="border-2 border-dashed border-slate-200 hover:border-teal-300 hover:bg-slate-50/50 rounded-xl p-5 text-center cursor-pointer transition space-y-2 group"
                >
                  <Upload className="w-5 h-5 text-slate-450 group-hover:text-primary-600 mx-auto transition" />
                  <p className="text-xs font-bold text-slate-700">Drop doctor prescription slip here</p>
                  <p className="text-[9px] text-slate-400">Loads a diagnostic mock scan of Amoxicillin</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Manual scheduling form */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Schedule Pill Manually</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleManualAdd} className="space-y-4 text-xs">
                {/* Pill Name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Medication Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Telma 40, Glycomet 500mg, Zincovit"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
                  />
                </div>

                {/* Dosage & Duration */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Dosage size</label>
                    <input
                      type="text"
                      required
                      value={newDosage}
                      onChange={(e) => setNewDosage(e.target.value)}
                      placeholder="e.g. 1 tablet"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Duration</label>
                    <input
                      type="text"
                      required
                      value={newDuration}
                      onChange={(e) => setNewDuration(e.target.value)}
                      placeholder="e.g. 14 days, Ongoing"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
                    />
                  </div>
                </div>

                {/* Timings */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Dose Schedule</label>
                  <div className="flex gap-2.5">
                    <label className="flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newMorning} 
                        onChange={(e) => setNewMorning(e.target.checked)} 
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span>Morning</span>
                    </label>
                    <label className="flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newAfternoon} 
                        onChange={(e) => setNewAfternoon(e.target.checked)} 
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span>Noon</span>
                    </label>
                    <label className="flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newNight} 
                        onChange={(e) => setNewNight(e.target.checked)} 
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span>Night</span>
                    </label>
                  </div>
                </div>

                {/* Food Relation */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Food Relation</label>
                    <select
                      value={newFood}
                      onChange={(e) => setNewFood(e.target.value as any)}
                      className="w-full px-2 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden bg-white text-slate-800"
                    >
                      <option value="any">Any Time</option>
                      <option value="before">Before Food</option>
                      <option value="after">After Food</option>
                      <option value="with">With Food</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Pills Count (For refill)</label>
                    <input
                      type="number"
                      required
                      value={newTotalPills}
                      onChange={(e) => setNewTotalPills(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-950 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer mt-2"
                >
                  Schedule Medication
                </button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {toastMessage && (
        <Toast
          message={toastMessage}
          type="info"
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
