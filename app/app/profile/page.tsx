'use client';

import React, { useState } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast, Dialog } from '@/components/ui';
import {
  User,
  Heart,
  TrendingUp,
  Activity,
  Plus,
  Scale,
  Droplet,
  Compass,
  AlertTriangle,
  UserCheck,
  Edit2
} from 'lucide-react';

export default function ProfilePage() {
  const { activeMember, vitalsHistory, addVitalLog } = useMediMate();
  const [isLogVitalsOpen, setIsLogVitalsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form States for Vitals
  const [bpSystolic, setBpSystolic] = useState(120);
  const [bpDiastolic, setBpDiastolic] = useState(80);
  const [sugar, setSugar] = useState(95);
  const [weight, setWeight] = useState(activeMember.weight);
  const [hydration, setHydration] = useState(1500);
  const [heartRate, setHeartRate] = useState(72);

  // Fetch active member's vitals
  const memberVitals = vitalsHistory.filter(v => v.memberId === activeMember.id);

  const handleLogVitals = (e: React.FormEvent) => {
    e.preventDefault();
    addVitalLog({
      date: new Date().toISOString().split('T')[0],
      bpSystolic,
      bpDiastolic,
      sugar,
      weight,
      hydration,
      heartRate
    });
    setIsLogVitalsOpen(false);
    setToastMessage('Vitals logged successfully. Charts updated.');
  };

  // Profile completion meter
  const getProfileCompletion = () => {
    let score = 50; // base name/age/blood group/etc
    if (activeMember.allergies.length > 0) score += 15;
    if (activeMember.chronicConditions.length > 0) score += 15;
    if (activeMember.height > 0 && activeMember.weight > 0) score += 20;
    return score;
  };

  const score = getProfileCompletion();

  // Custom SVG Chart Path generator
  const generateSvgPath = (values: number[], minVal: number, maxVal: number, width: number, height: number) => {
    if (values.length < 2) return '';
    const range = maxVal - minVal;
    const stepX = width / (values.length - 1);
    
    return values.map((val, idx) => {
      const x = idx * stepX;
      // invert Y since SVG coordinates increase downwards
      const percentage = (val - minVal) / range;
      const y = height - (percentage * (height - 20) + 10);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  };

  // Prepare chart metrics
  const dates = memberVitals.map(v => v.date.split('-')[2]); // just day number
  const weights = memberVitals.map(v => v.weight);
  const sugars = memberVitals.map(v => v.sugar);
  const bpSys = memberVitals.map(v => v.bpSystolic);
  const bpDia = memberVitals.map(v => v.bpDiastolic);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Health Profile & Vitals Tracker</h1>
          <p className="text-sm text-slate-500 mt-1">
            Review patient demographics and track historical physiological trends.
          </p>
        </div>
        <button
          onClick={() => setIsLogVitalsOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2.5 rounded-lg text-xs transition cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Log Current Vitals</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Demographic Cards & Profile Progress */}
        <div className="lg:col-span-4 space-y-6">
          {/* Patient Details */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle className="flex items-center justify-between">
                <span>Personal Details</span>
                <span className="text-[10px] font-bold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-600 uppercase">
                  {activeMember.relationship}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4 text-xs">
              <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                <div className="w-12 h-12 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-sm uppercase">
                  {activeMember.avatar}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{activeMember.name}</h3>
                  <p className="text-[10px] text-slate-400">Gender: {activeMember.gender} &bull; Age: {activeMember.age}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-slate-500">
                  <span>Blood Group:</span>
                  <span className="font-bold text-teal-800 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded">
                    {activeMember.bloodGroup}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-500">
                  <span>Height:</span>
                  <span className="font-semibold text-slate-800">{activeMember.height} cm</span>
                </div>
                <div className="flex justify-between items-center text-slate-500">
                  <span>Weight:</span>
                  <span className="font-semibold text-slate-800">{activeMember.weight} kg</span>
                </div>
              </div>

              <hr className="border-slate-100 my-1" />

              {/* Allergies list */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Allergies</label>
                <div className="flex flex-wrap gap-1">
                  {activeMember.allergies.length === 0 ? (
                    <span className="text-slate-400 italic">None logged</span>
                  ) : (
                    activeMember.allergies.map((a, i) => (
                      <span key={i} className="bg-rose-50 border border-rose-150 px-2.5 py-0.5 rounded text-rose-800 text-[10px] font-semibold">
                        {a}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Conditions */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Chronic Conditions</label>
                <div className="flex flex-wrap gap-1">
                  {activeMember.chronicConditions.length === 0 ? (
                    <span className="text-slate-400 italic">None logged</span>
                  ) : (
                    activeMember.chronicConditions.map((c, i) => (
                      <span key={i} className="bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded text-slate-700 text-[10px] font-semibold">
                        {c}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <hr className="border-slate-100 my-1" />

              {/* Emergency info */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-150 space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Emergency Contact</span>
                <p className="font-bold text-slate-800">{activeMember.emergencyContact.name}</p>
                <p className="text-[10px] text-slate-500 capitalize">{activeMember.emergencyContact.relationship} &bull; {activeMember.emergencyContact.phone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Profile Progress Meter */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Profile Verification</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-3.5 text-xs">
              <div className="flex justify-between items-center font-semibold text-slate-700">
                <span>Verification Score:</span>
                <span className="text-teal-600 font-bold">{score}% Complete</span>
              </div>
              <div className="w-full bg-slate-150 h-2 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full transition-all duration-300" style={{ width: `${score}%` }} />
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Ensure biometric factors are updated. Complete records enable precise symptom warnings and drug conflicts analysis.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Animated SVG Charts panels */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* BP Chart */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50 flex flex-row items-center justify-between">
              <div>
                <CardTitle>Blood Pressure Logs</CardTitle>
                <CardDescription>Systolic (Teal) and Diastolic (Slate) trends over the last week.</CardDescription>
              </div>
              <span className="text-[10px] font-mono font-bold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-600">
                Target: &lt; 120/80 mmHg
              </span>
            </CardHeader>
            <CardContent className="p-6">
              {bpSys.length < 2 ? (
                <div className="text-center py-10 text-slate-500 text-xs font-semibold">
                  Add more logs to render curves.
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Chart Wrapper */}
                  <div className="h-44 w-full bg-slate-50/50 border border-slate-150 rounded-xl p-3 relative flex flex-col justify-between">
                    <svg viewBox="0 0 500 120" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                      {/* Gridlines */}
                      <line x1="0" y1="10" x2="500" y2="10" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="60" x2="500" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="110" x2="500" y2="110" stroke="#f1f5f9" strokeWidth="1" />
                      
                      {/* Systolic Line */}
                      <path
                        d={generateSvgPath(bpSys, 60, 160, 500, 120)}
                        fill="none"
                        stroke="#0d9488"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />
                      {/* Diastolic Line */}
                      <path
                        d={generateSvgPath(bpDia, 60, 160, 500, 120)}
                        fill="none"
                        stroke="#475569"
                        strokeWidth="2"
                        strokeDasharray="3 3"
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />
                    </svg>

                    {/* X-Axis labels */}
                    <div className="flex justify-between text-[8px] font-bold text-slate-400 px-1 pt-2 font-mono">
                      {dates.map((d, i) => (
                        <span key={i}>July {d}</span>
                      ))}
                    </div>
                  </div>

                  {/* Vitals metrics details list */}
                  <div className="flex justify-around text-center text-xs pt-1 border-t border-slate-50">
                    <div>
                      <p className="text-[10px] text-slate-400 font-mono">AVG SYSTOLIC</p>
                      <p className="font-extrabold text-teal-700 mt-0.5">
                        {Math.round(bpSys.reduce((a,b)=>a+b, 0) / bpSys.length)} mmHg
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-mono">AVG DIASTOLIC</p>
                      <p className="font-extrabold text-slate-600 mt-0.5">
                        {Math.round(bpDia.reduce((a,b)=>a+b, 0) / bpDia.length)} mmHg
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Blood Sugar & Weight trends grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sugar tracker */}
            <Card>
              <CardHeader className="pb-3 border-b border-slate-50">
                <CardTitle className="text-sm">Blood Glucose Range</CardTitle>
                <CardDescription>Fasting glucose levels (mg/dL).</CardDescription>
              </CardHeader>
              <CardContent className="p-5">
                {sugars.length < 2 ? (
                  <p className="text-center py-6 text-xs text-slate-450">Log values to see trends.</p>
                ) : (
                  <div className="space-y-4">
                    <div className="h-28 w-full bg-slate-50 border border-slate-150 rounded-xl p-2 relative flex flex-col justify-between">
                      <svg viewBox="0 0 250 80" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                        <path
                          d={generateSvgPath(sugars, 60, 140, 250, 80)}
                          fill="none"
                          stroke="#d97706"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div className="flex justify-between text-[11px] font-semibold text-slate-650 px-1 border-t border-slate-50 pt-2">
                      <span>Recent Average:</span>
                      <span className="font-bold text-slate-900">
                        {Math.round(sugars.reduce((a,b)=>a+b,0) / sugars.length)} mg/dL
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Weight tracker */}
            <Card>
              <CardHeader className="pb-3 border-b border-slate-50">
                <CardTitle className="text-sm">Weight Progression</CardTitle>
                <CardDescription>Measured weight tracking (kg).</CardDescription>
              </CardHeader>
              <CardContent className="p-5">
                {weights.length < 2 ? (
                  <p className="text-center py-6 text-xs text-slate-450">Log values to see trends.</p>
                ) : (
                  <div className="space-y-4">
                    <div className="h-28 w-full bg-slate-50 border border-slate-150 rounded-xl p-2 relative flex flex-col justify-between">
                      <svg viewBox="0 0 250 80" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                        <path
                          d={generateSvgPath(weights, 10, 100, 250, 80)}
                          fill="none"
                          stroke="#2563eb"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div className="flex justify-between text-[11px] font-semibold text-slate-650 px-1 border-t border-slate-50 pt-2">
                      <span>Latest Weight:</span>
                      <span className="font-bold text-slate-900">{weights[weights.length - 1]} kg</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Log Vitals Modal */}
      <Dialog
        isOpen={isLogVitalsOpen}
        onClose={() => setIsLogVitalsOpen(false)}
        title={`Log Current Vitals for ${activeMember.name}`}
        description="Enter physiological readings to check target ranges."
      >
        <form onSubmit={handleLogVitals} className="space-y-4 text-xs">
          
          {/* BP inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Systolic BP (mmHg)</label>
              <input
                type="number"
                required
                value={bpSystolic}
                onChange={(e) => setBpSystolic(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Diastolic BP (mmHg)</label>
              <input
                type="number"
                required
                value={bpDiastolic}
                onChange={(e) => setBpDiastolic(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Glucose & Pulse */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Blood Sugar (mg/dL)</label>
              <input
                type="number"
                required
                value={sugar}
                onChange={(e) => setSugar(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Heart Rate (bpm)</label>
              <input
                type="number"
                required
                value={heartRate}
                onChange={(e) => setHeartRate(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Weight & Hydration */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Current Weight (kg)</label>
              <input
                type="number"
                required
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Water Intake (ml)</label>
              <input
                type="number"
                required
                value={hydration}
                onChange={(e) => setHydration(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Form Action */}
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setIsLogVitalsOpen(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 font-semibold rounded-lg text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 font-semibold text-white rounded-lg cursor-pointer transition"
            >
              Record Readings
            </button>
          </div>
        </form>
      </Dialog>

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
