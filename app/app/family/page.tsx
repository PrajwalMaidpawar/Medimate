'use client';

import React, { useState } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast, Dialog } from '@/components/ui';
import {
  Users,
  Plus,
  ArrowRightLeft,
  UserCheck,
  CheckCircle,
  Activity,
  Heart,
  UserPlus
} from 'lucide-react';

export default function FamilyProfilesPage() {
  const { familyMembers, activeMember, switchActiveMember, addFamilyMember } = useMediMate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form States
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Child');
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [bloodGroup, setBloodGroup] = useState('A+');
  const [allergiesText, setAllergiesText] = useState('');
  const [conditionsText, setConditionsText] = useState('');
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  const handleSwitch = (id: string, name: string) => {
    switchActiveMember(id);
    setToastMessage(`Patient workspace switched to: ${name}.`);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Process lists
    const allergies = allergiesText
      .split(',')
      .map(a => a.trim())
      .filter(a => a.length > 0);
    const chronicConditions = conditionsText
      .split(',')
      .map(c => c.trim())
      .filter(c => c.length > 0);

    addFamilyMember({
      name,
      relationship,
      age,
      gender,
      bloodGroup,
      allergies,
      chronicConditions,
      height,
      weight,
      emergencyContact: {
        name: emergencyName || activeMember.name,
        relationship: relationship === 'Child' ? 'Mother' : 'Caregiver',
        phone: emergencyPhone || '+1 (555) 123-4567'
      }
    });

    // Reset Form
    setName('');
    setRelationship('Child');
    setAge(30);
    setGender('Male');
    setBloodGroup('A+');
    setAllergiesText('');
    setConditionsText('');
    setHeight(170);
    setWeight(70);
    setEmergencyName('');
    setEmergencyPhone('');
    
    setIsAddModalOpen(false);
    setToastMessage(`Added family member ${name} to profiles.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Family Profiles</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage profiles and medical records for dependents, partner, or relatives in one place.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-4 py-2.5 rounded-lg text-xs transition cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Family Member</span>
        </button>
      </div>

      {/* Grid of Profile Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {familyMembers.map((member) => {
          const isActive = member.id === activeMember.id;
          return (
            <Card
              key={member.id}
              className={`flex flex-col justify-between border-2 transition hover-lift ${
                isActive ? 'border-teal-400/80 shadow-md' : 'border-slate-200'
              }`}
            >
              <CardHeader className="pb-3 flex flex-row items-center gap-3 border-b border-slate-50 bg-slate-55/20">
                {/* Initial Avatar */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm uppercase text-white ${
                  isActive ? 'bg-teal-600' : 'bg-slate-700'
                }`}>
                  {member.avatar}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 truncate max-w-[130px]">{member.name}</h3>
                  <span className="text-[10px] text-slate-500 capitalize">{member.relationship}</span>
                </div>
              </CardHeader>
              <CardContent className="p-5 flex-1 flex flex-col justify-between gap-5 text-xs">
                {/* Stats */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Age / Gender:</span>
                    <span className="font-semibold text-slate-850">{member.age} yrs / {member.gender}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-500">
                    <span>Blood Group:</span>
                    <span className="font-bold text-teal-800 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded">
                      {member.bloodGroup}
                    </span>
                  </div>
                  
                  {/* Allergies tag count */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Allergies:</span>
                    <div className="flex flex-wrap gap-1">
                      {member.allergies.length === 0 ? (
                        <span className="text-[10px] text-slate-400 italic">None logged</span>
                      ) : (
                        member.allergies.slice(0, 2).map((a, aIdx) => (
                          <span key={aIdx} className="text-[9px] bg-rose-50 border border-rose-150 px-2 py-0.5 rounded text-rose-700 truncate max-w-[100px]">
                            {a}
                          </span>
                        ))
                      )}
                      {member.allergies.length > 2 && (
                        <span className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">+{member.allergies.length - 2}</span>
                      )}
                    </div>
                  </div>

                  {/* Conditions */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Chronic Conditions:</span>
                    <div className="flex flex-wrap gap-1">
                      {member.chronicConditions.length === 0 ? (
                        <span className="text-[10px] text-slate-400 italic">None logged</span>
                      ) : (
                        member.chronicConditions.slice(0, 2).map((c, cIdx) => (
                          <span key={cIdx} className="text-[9px] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-650 truncate max-w-[100px]">
                            {c}
                          </span>
                        ))
                      )}
                      {member.chronicConditions.length > 2 && (
                        <span className="text-[9px] bg-slate-150 px-1.5 py-0.5 rounded text-slate-500">+{member.chronicConditions.length - 2}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Switch actions */}
                {isActive ? (
                  <div className="bg-teal-50 border border-teal-200/60 rounded-lg p-2 flex items-center justify-center gap-1.5 text-teal-800 font-semibold mt-2 select-none">
                    <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Active Profile</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleSwitch(member.id, member.name)}
                    className="w-full border border-slate-200 hover:bg-slate-50 font-semibold py-2 rounded-lg mt-2 text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer transition text-xs"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    <span>Switch Active Patient</span>
                  </button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add Dependent Modal */}
      <Dialog
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Family Member"
        description="Add a child, spouse, or parent to manage their medical logs."
      >
        <form onSubmit={handleAddMember} className="space-y-4 text-xs">
          
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
            />
          </div>

          {/* Relationship & Age */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Relationship</label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full px-2 py-2 border border-slate-200 rounded-lg bg-white focus:outline-hidden focus:ring-1 focus:ring-teal-500 text-slate-800"
              >
                <option value="Spouse">Spouse</option>
                <option value="Child">Child</option>
                <option value="Parent">Parent</option>
                <option value="Sibling">Sibling</option>
                <option value="Dependent">Dependent</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Age</label>
              <input
                type="number"
                required
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Gender & Blood Group */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-2 py-2 border border-slate-200 rounded-lg bg-white focus:outline-hidden focus:ring-1 focus:ring-teal-500 text-slate-800"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full px-2 py-2 border border-slate-200 rounded-lg bg-white focus:outline-hidden focus:ring-1 focus:ring-teal-500 text-slate-800"
              >
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Biometrics height/weight */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Lists fields */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Allergies (comma-separated)</label>
            <input
              type="text"
              value={allergiesText}
              onChange={(e) => setAllergiesText(e.target.value)}
              placeholder="e.g. Penicillin, Peanuts"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Conditions (comma-separated)</label>
            <input
              type="text"
              value={conditionsText}
              onChange={(e) => setConditionsText(e.target.value)}
              placeholder="e.g. Asthma, Hypertension"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
            />
          </div>

          {/* Emergency contacts */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Emergency Name</label>
              <input
                type="text"
                value={emergencyName}
                onChange={(e) => setEmergencyName(e.target.value)}
                placeholder="e.g. Pooja Sharma"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Emergency Phone</label>
              <input
                type="text"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                placeholder="e.g. +91 98100 12345"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 font-semibold rounded-lg text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 font-semibold text-white rounded-lg cursor-pointer transition"
            >
              Add Member Profile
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
