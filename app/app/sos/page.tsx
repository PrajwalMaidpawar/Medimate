'use client';

import React, { useState, useEffect } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast } from '@/components/ui';
import {
  AlertOctagon,
  Phone,
  ShieldAlert,
  Clock,
  User,
  Navigation,
  X
} from 'lucide-react';

export default function EmergencySosPage() {
  const { activeMember } = useMediMate();
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isAlertActive, setIsAlertActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeGuideTab, setActiveGuideTab] = useState<string>('cpr');

  const emergencyContacts = [
    { name: 'Ambulance Helpline', role: 'Medical Dispatch', phone: '102', primary: true },
    { name: 'National Emergency', role: 'General Support', phone: '112', primary: true },
    { name: activeMember.emergencyContact.name, role: activeMember.emergencyContact.relationship, phone: activeMember.emergencyContact.phone, primary: false }
  ];

  // Countdown timer logic
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setIsAlertActive(true);
      setCountdown(null);
      setToastMessage('SOS Dispatch alert sent. Caregivers have been notified with location data.');
      return;
    }
    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleStartSos = () => {
    if (isAlertActive) return;
    setCountdown(5);
  };

  const handleCancelSos = () => {
    setCountdown(null);
    setToastMessage('SOS Alert canceled.');
  };

  const handleClearAlert = () => {
    setIsAlertActive(false);
    setToastMessage('SOS Emergency alert deactivated.');
  };

  const firstAidGuides = [
    {
      id: 'cpr',
      title: 'CPR Actions (Adult)',
      steps: [
        'Call 102 (Ambulance) / 112 immediately and request medical support.',
        'Place the heel of one hand in the center of the chest, and the other hand on top.',
        'Push hard and fast (100–120 compressions per minute), compressing the chest at least 2 inches.',
        'Allow the chest to recoil fully between compressions.',
        'Continue until medical professionals arrive or an AED is ready.'
      ]
    },
    {
      id: 'chest-pain',
      title: 'Heart Attack Signs',
      steps: [
        'Have the person sit down, rest, and try to keep calm.',
        'Call 102 / 112 immediately. Do not ignore symptoms for more than 5 minutes.',
        'If the person is not allergic, have them chew and swallow a tablet of Aspirin (325mg) or Sorbitrate (if prescribed).',
        'If they stop breathing, begin CPR compressions immediately.'
      ]
    },
    {
      id: 'asthma',
      title: 'Severe Asthma Attack',
      steps: [
        'Help the person sit upright. Encourage them to take slow, steady breaths.',
        'Assist them in using their rescue inhaler (Asthalin) - typically 2 to 4 puffs.',
        'Loosen any tight clothing around their neck.',
        'If symptoms do not improve within 5-10 minutes, or if they struggle to speak, dial 102 / 112.'
      ]
    }
  ];

  const activeGuide = firstAidGuides.find(g => g.id === activeGuideTab) || firstAidGuides[0];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Emergency SOS System</h1>
        <p className="text-sm text-slate-500 mt-1">
          High-priority action page. Trigger dispatch notices and review instant first-aid guides.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Side: Distress button & Contact Hotlines */}
        <div className="md:col-span-7 space-y-6">
          
          {/* Distress Button card */}
          <Card className="border-rose-200 overflow-hidden">
            <CardHeader className="bg-rose-50 border-b border-rose-100 text-center pb-4">
              <CardTitle className="text-rose-805 flex items-center justify-center gap-2">
                <AlertOctagon className="w-5 h-5 text-rose-600 fill-rose-100 animate-pulse" />
                <span>Distress Alert Panel</span>
              </CardTitle>
              <CardDescription className="text-rose-700 font-medium">
                Hold for countdown to alert local dispatch and family contacts.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 flex flex-col items-center justify-center min-h-[300px] space-y-6 bg-rose-50/10">
              {countdown !== null ? (
                // Countdown Active
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 rounded-full border-4 border-rose-600 flex items-center justify-center text-4xl font-extrabold text-rose-600 animate-pulse font-mono">
                    {countdown}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Dispatching Alert in {countdown}s</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Click cancel below to stop transmission.</p>
                  </div>
                  <button
                    onClick={handleCancelSos}
                    className="bg-slate-900 hover:bg-slate-950 text-white font-semibold px-6 py-2.5 rounded-lg text-xs cursor-pointer transition flex items-center gap-1.5 mx-auto"
                  >
                    <X className="w-4 h-4" /> Cancel Alert
                  </button>
                </div>
              ) : isAlertActive ? (
                // Alert Sent State
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-rose-600 flex items-center justify-center text-white mx-auto animate-bounce shadow-lg">
                    <ShieldAlert className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-rose-800">ALERT TRANSMITTED</h3>
                    <p className="text-xs text-slate-700 leading-normal max-w-sm mt-1 mx-auto">
                      Emergency services have been contacted. Caregiver **{activeMember.emergencyContact.name}** has been notified of your location and medical background.
                    </p>
                  </div>
                  <button
                    onClick={handleClearAlert}
                    className="border border-slate-200 bg-white hover:bg-slate-50 font-semibold px-5 py-2.5 rounded-lg text-xs text-slate-700 cursor-pointer transition"
                  >
                    Dismiss Distress Alert
                  </button>
                </div>
              ) : (
                // Default Ready State
                <div className="text-center space-y-5">
                  <button
                    onClick={handleStartSos}
                    className="w-36 h-36 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-black text-lg tracking-wider flex items-center justify-center border-8 border-rose-100 hover:border-rose-200 transition-all duration-300 shadow-lg cursor-pointer transform active:scale-95 animate-pulse"
                  >
                    SOS
                  </button>
                  <p className="text-xs text-slate-505 max-w-xs leading-normal">
                    Press button to start countdown. Contacts will receive your blood group (**{activeMember.bloodGroup}**), allergies, and conditions.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick-Dial Hotlines */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Hotline Shortcuts</CardTitle>
            </CardHeader>
            <CardContent className="p-4.5 divide-y divide-slate-100">
              {emergencyContacts.map((contact, i) => (
                <div key={i} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center shrink-0 border ${
                      contact.primary ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}>
                      <User className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{contact.name}</h4>
                      <p className="text-[10px] text-slate-500 capitalize">{contact.role}</p>
                    </div>
                  </div>
                  <a
                    href={`tel:${contact.phone}`}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition ${
                      contact.primary 
                        ? 'bg-rose-600 border-rose-700 text-white hover:bg-rose-700' 
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {contact.phone}</span>
                  </a>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Side: CPR Guides & ER access */}
        <div className="md:col-span-5 space-y-6">
          
          {/* Quick First-Aid guides */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Immediate Action Guides</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {firstAidGuides.map(guide => (
                  <button
                    key={guide.id}
                    onClick={() => setActiveGuideTab(guide.id)}
                    className={`px-3 py-1.5 border text-[10px] font-bold uppercase rounded-lg cursor-pointer transition shrink-0 ${
                      activeGuideTab === guide.id 
                        ? 'bg-teal-50 border-teal-200 text-teal-800' 
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    {guide.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Steps display */}
              <div className="space-y-3 bg-slate-50/50 border border-slate-150 rounded-xl p-4 text-xs text-slate-700">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b border-slate-150 pb-1">
                  {activeGuide.title} Instructions
                </span>
                <ol className="list-decimal pl-4.5 space-y-2 leading-relaxed">
                  {activeGuide.steps.map((stepStr, idx) => (
                    <li key={idx}>{stepStr}</li>
                  ))}
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Nearest Hospital Card */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Nearest Emergency Center</CardTitle>
            </CardHeader>
            <CardContent className="p-4.5 space-y-3 text-xs leading-normal">
              <div>
                <h4 className="font-bold text-slate-900">Max Super Speciality Hospital</h4>
                <p className="text-[10px] text-slate-500">1.2 km away &bull; Open 24 Hours</p>
                <p className="text-[10px] text-slate-500 mt-1">Plot No. A-1, Sector 62, Noida, 201301</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href="tel:+911204012000"
                  className="flex items-center justify-center gap-1.5 p-2 border border-slate-200 hover:bg-slate-50 font-semibold rounded-lg text-slate-700 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" /> Call ER Desk
                </a>
                <button
                  onClick={() => setToastMessage('Hospital coordinates synced with GPS.')}
                  className="flex items-center justify-center gap-1.5 p-2 bg-slate-900 hover:bg-slate-950 font-semibold rounded-lg text-white cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" /> Get Directions
                </button>
              </div>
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
