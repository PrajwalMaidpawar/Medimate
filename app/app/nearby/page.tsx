'use client';

import React, { useState } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast } from '@/components/ui';
import {
  MapPin,
  Search,
  Phone,
  Clock,
  Compass,
  Star,
  Activity,
  Navigation
} from 'lucide-react';

export default function NearbyCarePage() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const tabs = ['All', 'Hospital', 'Clinic', 'Pharmacy', 'Diagnostic Lab'];

  const hospitalsList = [
    {
      id: 'h-1',
      name: 'Max Super Speciality Hospital',
      type: 'Hospital',
      distance: '1.2 km',
      rating: 4.8,
      address: 'Plot No. A-1, Sector 62, Noida, Uttar Pradesh 201301',
      phone: '+91 120 401 2000',
      openStatus: 'Open 24 Hours',
      emergencyCare: true,
      services: ['24/7 Emergency Room', 'Cardiac Trauma Care', 'Neurology Unit', 'Pediatric ICU', 'Diagnostics Labs']
    },
    {
      id: 'h-2',
      name: 'Prime Care Family Clinic',
      type: 'Clinic',
      distance: '0.8 km',
      rating: 4.5,
      address: '450 Shakti Khand 3, Indirapuram, Ghaziabad, Delhi NCR 201014',
      phone: '+91 120 345 6789',
      openStatus: 'Open: 8:00 AM - 9:00 PM',
      emergencyCare: false,
      services: ['General consultations', 'Minor dressings', 'Injections', 'Flu Vaccinations']
    },
    {
      id: 'h-3',
      name: 'Apollo Pharmacy',
      type: 'Pharmacy',
      distance: '0.4 km',
      rating: 4.6,
      address: 'Block B Market, Sector 62, Noida, 201301',
      phone: '+91 11 4050 6000',
      openStatus: 'Open 24 Hours',
      emergencyCare: false,
      services: ['Prescription Fills', 'Home Delivery', 'Vitamins & OTC', 'Diagnostic Bookings']
    },
    {
      id: 'h-4',
      name: 'Dr Lal PathLabs Diagnostics',
      type: 'Diagnostic Lab',
      distance: '2.1 km',
      rating: 4.3,
      address: 'Shop No. 5, Block C Market, Sector 18, Noida 201301',
      phone: '+91 11 3988 5050',
      openStatus: 'Open: 7:00 AM - 4:00 PM',
      emergencyCare: false,
      services: ['Blood test collection', 'Urine assays', 'Sugar Panels', 'Thyroid Profile', 'A1c Tests']
    },
    {
      id: 'h-5',
      name: 'Suburban Radiology Centre',
      type: 'Diagnostic Lab',
      distance: '3.0 km',
      rating: 4.7,
      address: '750 Connaught Place, New Delhi 110001',
      phone: '+91 11 4567 8901',
      openStatus: 'Open: 8:00 AM - 5:00 PM',
      emergencyCare: false,
      services: ['MRI Scanning', 'CT Scans', 'Ultrasounds', 'Bone Density Scans']
    }
  ];

  // Filter listings
  const filteredListings = hospitalsList.filter(item => {
    const matchTab = activeTab === 'All' || item.type === activeTab;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        item.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchTab && matchSearch;
  });

  const handleDirections = (name: string) => {
    setToastMessage(`Routing instructions to ${name} prepared.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Nearby Care Locator</h1>
        <p className="text-sm text-slate-500 mt-1">
          Find urgent care clinics, 24-hour pharmacies, and diagnostic centers in your coordinate range.
        </p>
      </div>

      {/* Search Bar and Categories Tabs */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hospitals or medical services (e.g. Blood test)..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 bg-white rounded-lg text-xs sm:text-sm focus:ring-1 focus:ring-teal-500 focus:outline-hidden text-slate-800"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3 py-1.5 border text-xs font-semibold rounded-lg shrink-0 cursor-pointer transition ${
                activeTab === t 
                  ? 'bg-teal-50 border-teal-300 text-teal-900' 
                  : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
              }`}
            >
              {t}s
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Directory Listings list */}
        <div className="lg:col-span-7 space-y-4">
          {filteredListings.length === 0 ? (
            <div className="text-center py-20 bg-white border border-slate-200 rounded-xl">
              <Compass className="w-10 h-10 text-slate-350 mx-auto mb-2" />
              <p className="text-slate-505 text-sm font-semibold">No medical listings found.</p>
              <p className="text-xs text-slate-400 mt-1">Try resetting your filters or typing a different query.</p>
            </div>
          ) : (
            filteredListings.map(item => (
              <Card key={item.id} className="hover-lift">
                <CardContent className="p-5 space-y-4">
                  {/* Card Header row */}
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.name}</h3>
                        <span className="text-[9px] font-bold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-605">
                          {item.type}
                        </span>
                        {item.emergencyCare && (
                          <span className="text-[9px] font-bold bg-rose-50 border border-rose-150 px-2 py-0.5 rounded text-rose-700">
                            ER 24/7
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-450 shrink-0" />
                        <span>{item.address} &bull; <span className="font-semibold text-slate-800">{item.distance}</span></span>
                      </p>
                    </div>

                    {/* Rating badge */}
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-450 text-amber-500" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Services capabilities tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.services.map((srv, sIdx) => (
                      <span key={sIdx} className="text-[10px] bg-slate-50 border border-slate-150 px-2 py-0.5 rounded text-slate-600">
                        {srv}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions Footer */}
                  <div className="flex items-center justify-between border-t border-slate-50 pt-3 text-xs">
                    <div className="flex items-center gap-3 text-slate-500">
                      <p className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{item.openStatus}</span>
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={`tel:${item.phone.replace(/[^0-9+]/g, '')}`}
                        className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Call Clinic</span>
                      </a>
                      <button
                        onClick={() => handleDirections(item.name)}
                        className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-3.5 py-2 rounded-lg text-xs transition cursor-pointer flex items-center gap-1"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Get Directions</span>
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Right Side: Map illustration visualization */}
        <div className="lg:col-span-5 h-full">
          <Card className="h-full min-h-[400px] flex flex-col">
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Coordinate Range Map</CardTitle>
              <CardDescription>Visualizing listings around Noida Sector 62.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center items-center p-6 bg-slate-50/50 relative overflow-hidden">
              
              {/* Mock Map Vector Grid */}
              <div className="w-full aspect-square border border-slate-200 bg-white rounded-xl relative overflow-hidden shadow-inner flex flex-col justify-between p-4">
                
                {/* Horizontal & Vertical gridlines representing a map grid */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-35 pointer-events-none">
                  <div className="border-r border-slate-100 border-b border-slate-100" />
                  <div className="border-r border-slate-100 border-b border-slate-100" />
                  <div className="border-r border-slate-100 border-b border-slate-100" />
                  <div className="border-r border-slate-100 border-b border-slate-100" />
                  <div className="border-r border-slate-100 border-b border-slate-100" />
                  <div className="border-b border-slate-100" />
                </div>

                {/* Primary User Residence marker */}
                <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 group">
                  <div className="w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-pulse">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                  <span className="bg-slate-900 text-white font-bold text-[8px] px-1.5 py-0.5 rounded mt-1 shadow-sm uppercase tracking-wider">
                    Home
                  </span>
                </div>

                {/* Listing Pin 1 (Hospital) */}
                <div className="absolute top-[25%] left-[30%] flex flex-col items-center">
                  <div className="w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center border border-white shadow-xs">
                    <Activity className="w-2.5 h-2.5 text-white" />
                  </div>
                  <span className="bg-slate-800 text-white text-[8px] px-1.5 py-0.5 rounded mt-0.5 shadow-xs truncate max-w-[80px]">
                    Max Hospital
                  </span>
                </div>

                {/* Listing Pin 2 (Pharmacy) */}
                <div className="absolute top-[68%] left-[72%] flex flex-col items-center">
                  <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center border border-white shadow-xs">
                    <span className="text-[8px] font-bold text-white leading-none">+</span>
                  </div>
                  <span className="bg-slate-800 text-white text-[8px] px-1.5 py-0.5 rounded mt-0.5 shadow-xs truncate max-w-[80px]">
                    Apollo Pharmacy
                  </span>
                </div>

                {/* Listing Pin 3 (Clinic) */}
                <div className="absolute top-[60%] left-[20%] flex flex-col items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center border border-white shadow-xs">
                    <span className="text-[8px] font-bold text-white leading-none">C</span>
                  </div>
                  <span className="bg-slate-800 text-white text-[8px] px-1.5 py-0.5 rounded mt-0.5 shadow-xs truncate max-w-[80px]">
                    Prime Care
                  </span>
                </div>

                {/* Compass visual decor */}
                <div className="absolute bottom-3 right-3 bg-white border border-slate-200 p-1.5 rounded-lg flex items-center justify-center opacity-85">
                  <Compass className="w-4.5 h-4.5 text-slate-500 animate-spin-slow" />
                </div>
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
