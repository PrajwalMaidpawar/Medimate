'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import {
  ShieldCheck,
  Activity,
  FileText,
  Clock,
  Users,
  Search,
  CheckCircle,
  ChevronDown,
  ArrowRight,
  HeartPulse
} from 'lucide-react';

export default function Homepage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const capabilities = [
    {
      icon: Activity,
      title: 'Structured Symptom Checker',
      desc: 'Answer a guided medical questionnaire to assess potential concerns, find urgency categories, and see recommended doctor specialties.',
      href: '/app/dashboard'
    },
    {
      icon: FileText,
      title: 'Lab Report Summarizer',
      desc: 'Upload PDFs or photos of complex blood work or scans. Get key values explained in plain, non-diagnostic terms with prepared questions for your doctor.',
      href: '/app/dashboard'
    },
    {
      icon: Clock,
      title: 'Medication Schedules',
      desc: 'Track daily pill schedules, set up custom morning/noon/night timelines, record adherence logs, and monitor remaining pills for refills.',
      href: '/app/dashboard'
    },
    {
      icon: Users,
      title: 'Unified Family Profiles',
      desc: 'Switch profiles instantly to view appointments, test summaries, and prescriptions for children, partners, or elderly relatives from a single portal.',
      href: '/app/dashboard'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Set Up Profiles',
      desc: 'Add profiles for yourself and family members. Document chronic conditions, blood groups, and penicillin or drug allergies.'
    },
    {
      num: '02',
      title: 'Log Vitals or Upload Reports',
      desc: 'Enter daily blood pressure or blood sugar readings, check active symptoms, or drop in recent lab report PDFs.'
    },
    {
      num: '03',
      title: 'Review Key Findings',
      desc: 'See custom SVG dashboards of vitals trends over time and read plain-language translations of lab values.'
    },
    {
      num: '04',
      title: 'Coordinate Care',
      desc: 'Check schedules, find nearby 24-hour pharmacies, book medical consultations, and trigger SOS alerts in case of urgent symptoms.'
    }
  ];

  const doctors = [
    {
      name: 'Dr. Rajesh Mehta',
      specialty: 'Family Medicine',
      exp: '14 years exp',
      rating: '4.9 (240 reviews)',
      avail: 'Tomorrow, 10:00 AM'
    },
    {
      name: 'Dr. Sunita Rao',
      specialty: 'Cardiology',
      exp: '11 years exp',
      rating: '5.0 (180 reviews)',
      avail: 'Wednesday, 11:30 AM'
    },
    {
      name: 'Dr. Alok Sen',
      specialty: 'Pediatrics',
      exp: '9 years exp',
      rating: '4.9 (310 reviews)',
      avail: 'Today, 03:15 PM'
    }
  ];

  const faqs = [
    {
      q: 'Is MediMate a replacement for professional medical advice or diagnoses?',
      a: 'Absolutely not. MediMate provides structured symptom guidance, translation of lab results, and health tracking tools for informational purposes. All insights are educational and do not constitute a formal diagnosis. Always consult a qualified medical professional for health concerns.'
    },
    {
      q: 'How does the family profile switching system work?',
      a: 'MediMate is built for caregivers. From the patient portal, you can create separate records, medication timelines, vital logs, and appointments for children, partners, or elderly relatives. Switch profiles with a single click in the sidebar to view their active charts.'
    },
    {
      q: 'Can I upload files other than blood tests?',
      a: 'Yes. The Medical Reports module supports scans (X-rays, MRIs), general prescriptions, and metabolic panels. It extracts values, categorizes results as Normal/Abnormal, and suggests list items for physician reviews.'
    },
    {
      q: 'Is my data shared or sold?',
      a: 'No. MediMate values data security above all else. Your records are strictly kept within your own secure dashboard environment, built to respect clinical privacy standards.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-white pt-10 pb-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-100">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Trusted Patient Care Coordinator
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.1]">
                Calm, Structured Health Management for Your Family
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Track daily medication routines, understand complex medical lab findings in plain language, check warning symptoms, and maintain history records for everyone you care for in one premium dashboard.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/app/dashboard"
                  className="flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 transition shadow-sm hover:shadow"
                >
                  Access Patient Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#features"
                  className="flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition"
                >
                  Explore Capabilities
                </Link>
              </div>
            </div>

            {/* Right Column Graphic */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md aspect-square bg-slate-50 border border-slate-150 rounded-2xl p-4 overflow-hidden shadow-xs">
                <Image
                  src="/hero-illustration.png"
                  alt="MediMate Digital Healthcare Dashboard Portal Preview"
                  fill
                  priority
                  className="object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Alert Banner */}
      <section className="bg-slate-900 text-white py-4.5 border-y border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="bg-rose-500/20 text-rose-400 font-semibold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider border border-rose-500/30 shrink-0">Disclaimer</span>
            <p className="text-xs text-slate-400 leading-normal">
              MediMate is an educational, digital health-tracking utility. It is not an emergency hotline or diagnostic service. In a medical emergency, call 112 / 102 immediately.
            </p>
          </div>
          <Link
            href="/app/sos"
            className="text-xs font-semibold text-rose-400 hover:text-rose-300 border border-rose-500/30 bg-rose-950/20 px-3.5 py-1.5 rounded-lg shrink-0 transition"
          >
            Emergency SOS Panel &rarr;
          </Link>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="features" className="py-20 bg-slate-50 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary-600">Unified Clinical Tools</h2>
            <p className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Practical health tools designed for human clarity, not template buzzwords.
            </p>
            <p className="text-slate-600">
              We focus on structure, readability, and immediate utility to give families actionable medical tracking tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs flex gap-5 hover-lift"
                >
                  <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">{cap.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
                    <Link
                      href={cap.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 pt-1"
                    >
                      Enter Module &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-white border-y border-slate-100 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary-600 font-mono">Simple Onboarding</h2>
            <p className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              How MediMate coordinates your records
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative space-y-3">
                <div className="text-4xl font-extrabold text-slate-200 font-mono">{step.num}</div>
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists Section */}
      <section id="team" className="py-20 bg-slate-50 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary-600">Consultation Directory</h2>
              <p className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Ready slots with certified physicians
              </p>
              <p className="text-slate-600">
                Explore available specialists mapped directly within our coordinate system for physical or telehealth consultations.
              </p>
            </div>
            <Link
              href="/app/appointments"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition shadow-xs shrink-0"
            >
              See All Specialists
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctors.map((doc, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
                <div>
                  <h4 className="font-bold text-slate-900">{doc.name}</h4>
                  <p className="text-xs text-primary-600 font-semibold">{doc.specialty}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{doc.exp}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 border-y border-slate-50 py-2.5">
                  <span className="text-amber-500">★</span>
                  <span>{doc.rating}</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    <p className="text-slate-400 text-[10px] uppercase">Next Available Slot</p>
                    <p className="text-slate-800 font-medium mt-0.5">{doc.avail}</p>
                  </div>
                  <Link
                    href="/app/appointments"
                    className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-3 py-1.5 rounded text-xs transition"
                  >
                    Book Slot
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white border-t border-slate-100 scroll-mt-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary-600">Frequently Asked</h2>
            <p className="text-3xl font-extrabold tracking-tight text-slate-900">
              Trust & Safety Details
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-200 rounded-lg overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-950 hover:bg-slate-50 transition cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="p-5 pt-0 text-sm text-slate-600 border-t border-slate-50 leading-relaxed bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <HeartPulse className="h-6 w-6 text-teal-400" />
              <span className="text-lg font-bold">MediMate</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">
              A healthcare record keeping and guidance platform engineered to help families coordinate medication schedules, translate clinical logs, and consult doctors.
            </p>
          </div>
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Patient Portal</h5>
            <ul className="space-y-2 text-xs">
              <li><Link href="/app/dashboard" className="hover:text-white transition">My Dashboard</Link></li>
              <li><Link href="/app/symptoms" className="hover:text-white transition">Symptom Checker</Link></li>
              <li><Link href="/app/reports" className="hover:text-white transition">Lab Reports</Link></li>
              <li><Link href="/app/medicines" className="hover:text-white transition">Medication Tracker</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Resources</h5>
            <ul className="space-y-2 text-xs">
              <li><Link href="/app/sos" className="hover:text-white transition">Emergency First Aid</Link></li>
              <li><Link href="/app/nearby" className="hover:text-white transition">Hospital Finder</Link></li>
              <li><Link href="/#faq" className="hover:text-white transition">Help Center</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Clinical Quality</h5>
            <p className="text-xs text-slate-500">
              All guides are modeled using reference health standards. This is not a diagnosis.
            </p>
            <p className="text-[10px] text-slate-600">
              &copy; {new Date().getFullYear()} MediMate Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
