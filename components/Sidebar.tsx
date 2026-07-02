'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMediMate } from '@/context/MediMateContext';
import {
  HeartPulse,
  LayoutDashboard,
  MessageSquare,
  Activity,
  FileText,
  Pill,
  Calendar,
  MapPin,
  AlertTriangle,
  Users,
  User,
  ChevronDown,
  LogOut
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const { familyMembers, activeMember, switchActiveMember } = useMediMate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
    { name: 'AI Assistant', path: '/app/chat', icon: MessageSquare },
    { name: 'Symptom Checker', path: '/app/symptoms', icon: Activity },
    { name: 'Reports', path: '/app/reports', icon: FileText },
    { name: 'Medicines', path: '/app/medicines', icon: Pill },
    { name: 'Appointments', path: '/app/appointments', icon: Calendar },
    { name: 'Nearby Care', path: '/app/nearby', icon: MapPin },
    { name: 'Emergency SOS', path: '/app/sos', icon: AlertTriangle, danger: true },
    { name: 'Family Profiles', path: '/app/family', icon: Users },
    { name: 'Health Profile', path: '/app/profile', icon: User }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen shrink-0 border-r border-slate-800">
      {/* Brand Logo */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-2">
        <HeartPulse className="h-6.5 w-6.5 text-teal-400" />
        <span className="text-xl font-bold tracking-tight text-white">MediMate</span>
        <span className="text-[10px] uppercase font-bold text-teal-400 border border-teal-500/30 px-1.5 py-0.5 rounded ml-auto">Portal</span>
      </div>

      {/* Active Profile Switcher */}
      <div className="p-4 border-b border-slate-800 relative">
        <label className="text-[10px] font-bold tracking-wider text-slate-500 uppercase block mb-1">Active Patient</label>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="w-full flex items-center gap-3 bg-slate-850 hover:bg-slate-800/80 text-left px-3 py-2.5 rounded-lg border border-slate-700/50 transition cursor-pointer text-white"
        >
          {/* Avatar Icon */}
          <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center font-semibold text-xs text-white uppercase shrink-0">
            {activeMember.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate leading-none mb-1">{activeMember.name}</p>
            <span className="text-[10px] text-slate-400 capitalize">{activeMember.relationship}</span>
          </div>
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className="absolute left-4 right-4 mt-2 bg-slate-850 border border-slate-700 rounded-lg shadow-xl z-55 overflow-hidden animate-in fade-in duration-100">
            <div className="py-1">
              {familyMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => {
                    switchActiveMember(member.id);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs flex items-center gap-3 hover:bg-slate-800 transition ${
                    member.id === activeMember.id ? 'bg-slate-800 text-teal-400 font-semibold' : 'text-slate-300'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] uppercase text-white ${
                    member.id === activeMember.id ? 'bg-teal-600' : 'bg-slate-700'
                  }`}>
                    {member.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate leading-none">{member.name}</p>
                    <span className="text-[9px] text-slate-500 block mt-0.5 capitalize">{member.relationship}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nav Menu Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          if (item.danger) {
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition border ${
                  isActive
                    ? 'bg-rose-950/40 text-rose-400 border-rose-900/60'
                    : 'text-rose-400/90 border-transparent hover:bg-rose-950/20 hover:text-rose-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                isActive
                  ? 'bg-teal-900/30 text-teal-400 font-semibold'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-slate-400 hover:text-white transition rounded-lg hover:bg-slate-800/40"
        >
          <LogOut className="w-4.5 h-4.5" />
          <span>Exit Portal</span>
        </Link>
      </div>
    </aside>
  );
}
