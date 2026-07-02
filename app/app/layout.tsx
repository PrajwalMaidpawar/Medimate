'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { useMediMate } from '@/context/MediMateContext';
import { Bell, AlertCircle, Heart } from 'lucide-react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { activeMember } = useMediMate();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
      {/* Persistent Sidebar */}
      <Sidebar />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-150 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Patient Workspace</span>
            <span className="text-slate-300">/</span>
            <span className="text-xs text-slate-700 font-semibold uppercase tracking-wider">{activeMember.name}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick SOS Indicator */}
            <Link
              href="/app/sos"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 border border-rose-100 hover:bg-rose-100/70 text-rose-700 text-xs font-semibold rounded-lg transition"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>SOS Emergency</span>
            </Link>

            {/* Notification Bell */}
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition relative cursor-pointer">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full border border-white" />
            </button>

            <hr className="h-4 w-[1px] border-l border-slate-200" />

            {/* Small Active Badge */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Secured Session</span>
            </div>
          </div>
        </header>

        {/* Scrollable Work Viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
