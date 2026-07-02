'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  CheckCircle,
  ShieldAlert,
  Search,
  Stethoscope,
  Info
} from 'lucide-react';

export default function SymptomCheckerPage() {
  const [step, setStep] = useState(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [duration, setDuration] = useState('1-3 days');
  const [severity, setSeverity] = useState('Moderate');
  const [additionalAnswers, setAdditionalAnswers] = useState<Record<string, boolean>>({
    shortnessOfBreath: false,
    chestPressure: false,
    feverPresent: false
  });

  const commonSymptoms = [
    'Fever',
    'Dry Cough',
    'Severe Headache',
    'Chest Pain',
    'Sore Throat',
    'Shortness of breath',
    'Fatigue',
    'Nausea'
  ];

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleReset = () => {
    setSelectedSymptoms([]);
    setDuration('1-3 days');
    setSeverity('Moderate');
    setAdditionalAnswers({
      shortnessOfBreath: false,
      chestPressure: false,
      feverPresent: false
    });
    setStep(1);
  };

  // Determine guidance output based on selected answers
  const generateGuidance = () => {
    const hasChestPain = selectedSymptoms.includes('Chest Pain');
    const hasBreathless = selectedSymptoms.includes('Shortness of breath') || additionalAnswers.shortnessOfBreath;
    const hasFever = selectedSymptoms.includes('Fever') || additionalAnswers.feverPresent;
    const isSevere = severity === 'Severe';

    if (hasChestPain || (hasBreathless && isSevere)) {
      return {
        level: 'Emergency Care Required',
        levelColor: 'bg-rose-50 border-rose-200 text-rose-800',
        badgeColor: 'bg-rose-600 text-white',
        desc: 'Critical indicators present. These symptoms require immediate professional clinical assessment to rule out acute cardiovascular or pulmonary emergencies.',
        actions: [
          'Call 112 / 102 or visit the nearest emergency room immediately.',
          'Do not drive yourself to the clinic; call for an ambulance.',
          'Take prescribed emergency medications (e.g., Sorbitrate, Asthalin) if previously advised by your physician.'
        ],
        specialist: 'Cardiology / Emergency Medicine',
        disclaimer: 'This recommendation is a clinical guidance threshold and does not constitute a diagnostic decree.'
      };
    }

    if (hasBreathless || isSevere || (hasFever && duration === 'More than a week')) {
      return {
        level: 'Urgent Consultation',
        levelColor: 'bg-amber-50 border-amber-200 text-amber-800',
        badgeColor: 'bg-amber-500 text-white',
        desc: 'Symptoms are significant or prolonged and require timely medical review within 12–24 hours to prevent complications.',
        actions: [
          'Schedule an urgent telehealth or same-day clinic consultation.',
          'Monitor blood pressure and blood glucose frequently.',
          'Rest and isolate if infectious symptoms (fever, cough, possible dengue/flu) are present.'
        ],
        specialist: 'Pulmonology / Family Medicine',
        disclaimer: 'Always verify clinical recommendations with your primary care provider.'
      };
    }

    if (selectedSymptoms.length > 0) {
      return {
        level: 'Primary Care Consultation',
        levelColor: 'bg-blue-50 border-blue-200 text-blue-800',
        badgeColor: 'bg-blue-600 text-white',
        desc: 'Mild to moderate symptoms that are stable. A scheduled routine evaluation with your doctor is recommended to check progression.',
        actions: [
          'Book a routine appointment with your primary care physician (e.g., Dr. Rajesh Mehta).',
          'Keep a daily log of temperature and symptoms.',
          'Take Calpol 650 or Crocin (Paracetamol) as needed for fever and body aches, respecting safety intervals.'
        ],
        specialist: 'Family Medicine / Pediatrics',
        disclaimer: 'Self-monitoring should be replaced by physical clinical reviews if symptoms persist.'
      };
    }

    return {
      level: 'Self-Care / Monitoring',
      levelColor: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      badgeColor: 'bg-emerald-600 text-white',
      desc: 'No high-risk symptom parameters selected. Focus on hydration, rest, and check in if symptoms worsen.',
      actions: [
        'Maintain adequate hydration (coconut water, warm fluids).',
        'Get 7–8 hours of restful sleep.',
        'Use the Symptom Checker again if new indicators appear.'
      ],
      specialist: 'General Wellness / Lifestyle',
      disclaimer: 'This guidance assumes stable vital parameters.'
    };
  };

  const guidance = generateGuidance();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Symptom Checker</h1>
        <p className="text-sm text-slate-500 mt-1">
          Complete our clinical questionnaire to understand urgency thresholds and next steps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Interactive Questionnaire */}
        <div className="lg:col-span-8">
          <Card className="min-h-[400px] flex flex-col justify-between">
            <CardHeader className="border-b border-slate-50 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Step {step} of 4 &bull; {step === 1 ? 'Select Symptoms' : step === 2 ? 'Duration & Severity' : step === 3 ? 'Refine Check' : 'Guidance Report'}
                </span>
                {step > 1 && (
                  <button 
                    onClick={handleReset} 
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Start Over
                  </button>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6 flex-1 flex flex-col justify-between">
              
              {/* Step 1: Select Symptoms */}
              {step === 1 && (
                <div className="space-y-6 flex-1">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Select any symptoms you are experiencing</h3>
                    <p className="text-xs text-slate-500">You may select multiple symptoms from the list below.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {commonSymptoms.map(symptom => {
                      const isSelected = selectedSymptoms.includes(symptom);
                      return (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => handleSymptomToggle(symptom)}
                          className={`p-3 rounded-lg border text-xs font-semibold text-left transition cursor-pointer ${
                            isSelected 
                              ? 'bg-teal-50 border-teal-300 text-teal-900 shadow-xs' 
                              : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{symptom}</span>
                            {isSelected && <span className="text-teal-600 text-[10px]">✔</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Manual search input simulation */}
                  <div className="space-y-2 pt-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Search other symptoms</label>
                    <div className="relative max-w-md">
                      <Search className="w-4 h-4 text-slate-450 absolute left-3 top-3" />
                      <input 
                        type="text" 
                        placeholder="Type e.g., muscle aches, allergy rash, stomach cramps..." 
                        className="w-full pl-9 pr-4 py-2 border border-slate-200 bg-white rounded-lg text-xs focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Duration & Severity */}
              {step === 2 && (
                <div className="space-y-6 flex-1">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Detail duration and severity</h3>
                    <p className="text-xs text-slate-500">This calibrates symptom progression metrics.</p>
                  </div>

                  {/* Duration Picker */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Symptom Duration</label>
                    <div className="flex flex-wrap gap-2">
                      {['Less than 24h', '1-3 days', '4-7 days', 'More than a week'].map(d => (
                        <button
                          key={d}
                          onClick={() => setDuration(d)}
                          className={`px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition ${
                            duration === d 
                              ? 'bg-teal-50 border-teal-300 text-teal-900' 
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Severity Slider */}
                  <div className="space-y-3 pt-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Severity Level</label>
                    <div className="flex gap-2">
                      {['Mild', 'Moderate', 'Severe'].map(s => (
                        <button
                          key={s}
                          onClick={() => setSeverity(s)}
                          className={`flex-1 py-2.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                            severity === s 
                              ? s === 'Severe' 
                                ? 'bg-rose-50 border-rose-300 text-rose-800' 
                                : 'bg-teal-50 border-teal-300 text-teal-900'
                              : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Refine Questions */}
              {step === 3 && (
                <div className="space-y-6 flex-1">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Additional Screeners</h3>
                    <p className="text-xs text-slate-500">Checking for clinical danger triggers.</p>
                  </div>

                  <div className="space-y-4">
                    {/* Screener 1 */}
                    <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-lg bg-slate-50/50">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Are you experiencing chest pressure, pain, or tightness?</p>
                        <span className="text-[10px] text-slate-400">Important cardiovascular marker</span>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button 
                          onClick={() => setAdditionalAnswers(prev => ({ ...prev, chestPressure: true }))}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition ${additionalAnswers.chestPressure ? 'bg-rose-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          Yes
                        </button>
                        <button 
                          onClick={() => setAdditionalAnswers(prev => ({ ...prev, chestPressure: false }))}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition ${!additionalAnswers.chestPressure ? 'bg-slate-700 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Screener 2 */}
                    <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-lg bg-slate-50/50">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Do you have shortness of breath or trouble breathing?</p>
                        <span className="text-[10px] text-slate-400">Important pulmonary marker</span>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button 
                          onClick={() => setAdditionalAnswers(prev => ({ ...prev, shortnessOfBreath: true }))}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition ${additionalAnswers.shortnessOfBreath ? 'bg-rose-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          Yes
                        </button>
                        <button 
                          onClick={() => setAdditionalAnswers(prev => ({ ...prev, shortnessOfBreath: false }))}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition ${!additionalAnswers.shortnessOfBreath ? 'bg-slate-700 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          No
                        </button>
                      </div>
                    </div>

                    {/* Screener 3 */}
                    <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-lg bg-slate-50/50">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Do you have an active fever?</p>
                        <span className="text-[10px] text-slate-400">Infectious indicator</span>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button 
                          onClick={() => setAdditionalAnswers(prev => ({ ...prev, feverPresent: true }))}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition ${additionalAnswers.feverPresent ? 'bg-rose-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          Yes
                        </button>
                        <button 
                          onClick={() => setAdditionalAnswers(prev => ({ ...prev, feverPresent: false }))}
                          className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition ${!additionalAnswers.feverPresent ? 'bg-slate-700 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Guidance Report */}
              {step === 4 && (
                <div className="space-y-5 flex-1">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Symptom Assessment Report</span>
                    <h3 className="text-lg font-bold text-slate-900">Guidance Summary</h3>
                  </div>

                  {/* Urgency Badge Alert Block */}
                  <div className={`p-4 rounded-xl border flex gap-3.5 ${guidance.levelColor}`}>
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider ${guidance.badgeColor}`}>
                          {guidance.level}
                        </span>
                      </div>
                      <p className="text-xs font-semibold leading-relaxed">{guidance.desc}</p>
                    </div>
                  </div>

                  {/* Actions & Next Steps */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Recommended Next Steps:</h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {guidance.actions.map((act, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Specialist Mapping */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Stethoscope className="w-4 h-4 text-primary-600" />
                      <span>Recommended Specialty:</span>
                    </div>
                    <span className="font-bold text-slate-900">{guidance.specialist}</span>
                  </div>
                </div>
              )}

              {/* Navigation Action Buttons */}
              <div className="flex justify-between mt-8 border-t border-slate-50 pt-4 shrink-0">
                {step > 1 && step < 4 ? (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="border border-slate-200 hover:bg-slate-100 font-semibold px-4 py-2 rounded-lg text-xs text-slate-700 cursor-pointer"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step === 4 ? (
                  <button
                    onClick={handleReset}
                    className="bg-slate-900 hover:bg-slate-950 text-white font-semibold px-5 py-2.5 rounded-lg text-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Run Another Assessment</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 && selectedSymptoms.length === 0}
                    className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2.5 rounded-lg text-xs cursor-pointer flex items-center gap-1 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{step === 3 ? 'Generate Guidance' : 'Continue'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

            </CardContent>
          </Card>
        </div>

        {/* Right Side: Disclaimer and Safety Warnings */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-rose-100 bg-rose-50/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-rose-800 flex items-center gap-1.5">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>Emergency Signals</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <p className="text-xs text-rose-700 leading-relaxed font-semibold">
                If you or your family member displays any of the following symptoms, skip this assessment and seek immediate emergency care:
              </p>
              <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1 leading-relaxed">
                <li>Sudden numbness or weakness in the face, arm, or leg.</li>
                <li>Sudden severe chest pressure, radiating down the arm.</li>
                <li>Inability to catch your breath or severe gasping.</li>
                <li>Sudden confusion, slurred speech, or loss of balance.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-1.5">
                <Info className="w-4 h-4 text-primary-600 shrink-0" />
                <span>Medical Disclaimer</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                MediMate Symptom Checker is an educational assessment framework based on medical literature guidelines. It is not diagnostic, and should not replace advice from a physician. If you are concerned about your condition, contact a licensed clinical practitioner or call emergency lines (112 / 102).
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
