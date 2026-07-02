'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { FamilyMember, MedicalReport, Medication, Appointment, VitalLog, ChatMessage } from '../types';
import { mockFamilyMembers, mockMedicalReports, mockMedications, mockAppointments, mockVitalLogs } from '../data/mockData';

interface MediMateContextType {
  activeMemberId: string;
  activeMember: FamilyMember;
  familyMembers: FamilyMember[];
  reports: MedicalReport[];
  medications: Medication[];
  appointments: Appointment[];
  vitalsHistory: VitalLog[];
  chatSessions: Record<string, ChatMessage[]>;
  switchActiveMember: (id: string) => void;
  addFamilyMember: (member: Omit<FamilyMember, 'id' | 'avatar'>) => void;
  addReport: (report: Omit<MedicalReport, 'id' | 'memberId'>) => void;
  addMedication: (medication: Omit<Medication, 'id' | 'memberId' | 'logs'>) => void;
  toggleMedicationLog: (medId: string, date: string, timeOfDay: 'morning' | 'afternoon' | 'night', taken: boolean) => void;
  bookAppointment: (apt: Omit<Appointment, 'id' | 'memberId' | 'status'>) => void;
  cancelAppointment: (aptId: string) => void;
  addChatMessage: (text: string, sender: 'user' | 'assistant', type?: 'general' | 'symptom' | 'report' | 'medication', attachedReportId?: string) => void;
  addVitalLog: (log: Omit<VitalLog, 'id' | 'memberId'>) => void;
}

const MediMateContext = createContext<MediMateContextType | undefined>(undefined);

export function MediMateProvider({ children }: { children: React.ReactNode }) {
  // Core states
  const [activeMemberId, setActiveMemberId] = useState<string>('pooja');
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(mockFamilyMembers);
  const [reports, setReports] = useState<MedicalReport[]>(mockMedicalReports);
  const [medications, setMedications] = useState<Medication[]>(mockMedications);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [vitalsHistory, setVitalsHistory] = useState<VitalLog[]>(mockVitalLogs);
  const [chatSessions, setChatSessions] = useState<Record<string, ChatMessage[]>>({
    pooja: [
      {
        id: 'msg-s1',
        sender: 'assistant',
        text: "Hello Pooja! I've analyzed your recent blood work. You have normal CBC values, but your Vitamin D level is slightly low (22 ng/mL). How can I assist you with this or your medications today?",
        timestamp: '2026-07-02T10:00:00Z',
        type: 'report'
      }
    ],
    savitri: [
      {
        id: 'msg-h1',
        sender: 'assistant',
        text: "Welcome Savitri. I can assist you with tracking your hypertension and blood sugar logs. Remember to take Telma 40 this morning before breakfast.",
        timestamp: '2026-07-02T08:00:00Z',
        type: 'medication'
      }
    ]
  });

  // Derived active member
  const activeMember = familyMembers.find(m => m.id === activeMemberId) || familyMembers[0];

  // Actions
  const switchActiveMember = (id: string) => {
    if (familyMembers.some(m => m.id === id)) {
      setActiveMemberId(id);
    }
  };

  const addFamilyMember = (newMember: Omit<FamilyMember, 'id' | 'avatar'>) => {
    const id = newMember.name.toLowerCase().replace(/\s+/g, '-');
    const initials = newMember.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
    const created: FamilyMember = {
      ...newMember,
      id,
      avatar: initials
    };
    setFamilyMembers(prev => [...prev, created]);
  };

  const addReport = (newReport: Omit<MedicalReport, 'id' | 'memberId'>) => {
    const id = `rep-${Math.floor(1000 + Math.random() * 9000)}`;
    const created: MedicalReport = {
      ...newReport,
      id,
      memberId: activeMemberId
    };
    setReports(prev => [created, ...prev]);
  };

  const addMedication = (newMed: Omit<Medication, 'id' | 'memberId' | 'logs'>) => {
    const id = `med-${Math.floor(1000 + Math.random() * 9000)}`;
    const created: Medication = {
      ...newMed,
      id,
      memberId: activeMemberId,
      logs: []
    };
    setMedications(prev => [created, ...prev]);
  };

  const toggleMedicationLog = (medId: string, date: string, timeOfDay: 'morning' | 'afternoon' | 'night', taken: boolean) => {
    setMedications(prev =>
      prev.map(med => {
        if (med.id !== medId) return med;
        const otherLogs = med.logs.filter(l => !(l.date === date && l.timeOfDay === timeOfDay));
        return {
          ...med,
          logs: [...otherLogs, { date, timeOfDay, taken }],
          pillsRemaining: taken ? Math.max(0, med.pillsRemaining - 1) : med.pillsRemaining
        };
      })
    );
  };

  const bookAppointment = (apt: Omit<Appointment, 'id' | 'memberId' | 'status'>) => {
    const id = `apt-${Math.floor(1000 + Math.random() * 9000)}`;
    const created: Appointment = {
      ...apt,
      id,
      memberId: activeMemberId,
      status: 'Upcoming'
    };
    setAppointments(prev => [created, ...prev]);
  };

  const cancelAppointment = (aptId: string) => {
    setAppointments(prev =>
      prev.map(apt => (apt.id === aptId ? { ...apt, status: 'Cancelled' as const } : apt))
    );
  };

  const addChatMessage = (text: string, sender: 'user' | 'assistant', type: 'general' | 'symptom' | 'report' | 'medication' = 'general', attachedReportId?: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender,
      text,
      timestamp: new Date().toISOString(),
      type,
      attachedReportId
    };

    setChatSessions(prev => {
      const activeLogs = prev[activeMemberId] || [];
      return {
        ...prev,
        [activeMemberId]: [...activeLogs, newMsg]
      };
    });
  };

  const addVitalLog = (log: Omit<VitalLog, 'id' | 'memberId'>) => {
    const id = `v-${activeMemberId}-${Date.now()}`;
    const created: VitalLog = {
      ...log,
      id,
      memberId: activeMemberId
    };
    setVitalsHistory(prev => [...prev, created]);
  };

  // Helper: Initialize welcome chat for newly switched or created user if empty
  useEffect(() => {
    if (!chatSessions[activeMemberId]) {
      setChatSessions(prev => ({
        ...prev,
        [activeMemberId]: [
          {
            id: `msg-${Date.now()}`,
            sender: 'assistant',
            text: `Hello ${activeMember.name}! I am your MediMate Assistant. How can I help you today with your medical history, vitals, medications, or symptom guidance?`,
            timestamp: new Date().toISOString(),
            type: 'general'
          }
        ]
      }));
    }
  }, [activeMemberId, activeMember, chatSessions]);

  return (
    <MediMateContext.Provider
      value={{
        activeMemberId,
        activeMember,
        familyMembers,
        reports,
        medications,
        appointments,
        vitalsHistory,
        chatSessions,
        switchActiveMember,
        addFamilyMember,
        addReport,
        addMedication,
        toggleMedicationLog,
        bookAppointment,
        cancelAppointment,
        addChatMessage,
        addVitalLog
      }}
    >
      {children}
    </MediMateContext.Provider>
  );
}

export function useMediMate() {
  const context = useContext(MediMateContext);
  if (context === undefined) {
    throw new Error('useMediMate must be used within a MediMateProvider');
  }
  return context;
}
