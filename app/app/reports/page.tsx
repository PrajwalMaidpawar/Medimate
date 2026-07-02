'use client';

import React, { useState } from 'react';
import { useMediMate } from '@/context/MediMateContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Toast } from '@/components/ui';
import {
  FileText,
  Upload,
  CheckCircle,
  FileSpreadsheet,
  Download,
  Share2,
  ListRestart,
  HelpCircle,
  FileCheck
} from 'lucide-react';

export default function ReportsPage() {
  const { activeMember, reports, addReport } = useMediMate();
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter reports
  const memberReports = reports.filter(r => r.memberId === activeMember.id);
  const activeReport = reports.find(r => r.id === selectedReportId) || memberReports[0];

  // Mock report templates to simulate scan results
  const mockReportTemplates = [
    {
      title: 'Comprehensive Metabolic Panel (CMP)',
      category: 'Blood Work' as const,
      status: 'Abnormal' as const,
      summary: 'Kidney and liver filters are optimal. Borderline high total cholesterol is present along with a mild Vitamin D deficiency.',
      findings: [
        { parameter: 'Total Cholesterol', value: '215', unit: 'mg/dL', status: 'High' as const, referenceRange: '< 200' },
        { parameter: '25-Hydroxy Vitamin D', value: '22', unit: 'ng/mL', status: 'Low' as const, referenceRange: '30 - 100' },
        { parameter: 'Calcium', value: '9.4', unit: 'mg/dL', status: 'Normal' as const, referenceRange: '8.6 - 10.2' },
        { parameter: 'Fasting Blood Glucose', value: '95', unit: 'mg/dL', status: 'Normal' as const, referenceRange: '70 - 99' }
      ],
      questionsForDoctor: [
        'Do I need a prescription D3 weekly capsule or Zincovit daily?',
        'How much should I restrict saturated fat to drop my cholesterol level below 200?'
      ]
    },
    {
      title: 'Thyroid Stimulating Hormone (TSH) Screen',
      category: 'Blood Work' as const,
      status: 'Normal' as const,
      summary: 'Thyroid levels are balanced. Pituitary-thyroid gland feedback is working correctly.',
      findings: [
        { parameter: 'TSH', value: '2.4', unit: 'uIU/mL', status: 'Normal' as const, referenceRange: '0.40 - 4.50' },
        { parameter: 'Free T4', value: '1.2', unit: 'ng/dL', status: 'Normal' as const, referenceRange: '0.8 - 1.8' }
      ],
      questionsForDoctor: [
        'Confirming that these values rule out thyroid gland sluggishness as a source of fatigue?'
      ]
    }
  ];

  const handleMockUpload = () => {
    setIsUploading(true);
    setUploadProgress(10);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Select random template to drop in
          const template = mockReportTemplates[Math.floor(Math.random() * mockReportTemplates.length)];
          addReport({
            title: template.title,
            date: new Date().toISOString().split('T')[0],
            category: template.category,
            status: template.status,
            summary: template.summary,
            findings: template.findings,
            questionsForDoctor: template.questionsForDoctor,
            fileSize: '512 KB'
          });
          
          setIsUploading(false);
          setToastMessage('Report successfully scanned and clinical data extracted.');
          return 0;
        }
        return prev + 30;
      });
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Medical Reports & Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">
          Upload diagnostic records to get key parameters explained and prepare questions for your physician.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Upload & History list */}
        <div className="lg:col-span-5 space-y-6">
          {/* File Upload card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Upload Lab Records</CardTitle>
              <CardDescription>Drag and drop reports (PDF, PNG, JPG up to 10MB)</CardDescription>
            </CardHeader>
            <CardContent>
              {isUploading ? (
                <div className="border-2 border-dashed border-teal-200 rounded-xl p-8 text-center bg-teal-50/20 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center mx-auto text-teal-600 animate-spin">
                    <ListRestart className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">MediMate AI Extraction Scanning...</h4>
                    <p className="text-[10px] text-slate-400 mt-1">Reading clinical tokens: {uploadProgress}%</p>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden max-w-xs mx-auto">
                    <div className="bg-primary-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                  </div>
                </div>
              ) : (
                <div
                  onClick={handleMockUpload}
                  className="border-2 border-dashed border-slate-200 hover:border-teal-300 hover:bg-slate-50/50 rounded-xl p-8 text-center cursor-pointer transition space-y-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-50 group-hover:bg-teal-50 border border-slate-150 group-hover:border-teal-100 flex items-center justify-center mx-auto text-slate-400 group-hover:text-primary-600 transition">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700">Click to upload diagnostic file</p>
                    <p className="text-[10px] text-slate-400 mt-1">Supports blood panels, metabolics, urine assays, and imaging sheets</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Historical Report List */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle>Report History ({memberReports.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-3 divide-y divide-slate-100">
              {memberReports.length === 0 ? (
                <div className="text-center py-10">
                  <FileText className="w-10 h-10 text-slate-350 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm font-medium">No reports logged for {activeMember.name}.</p>
                  <p className="text-[10px] text-slate-400 mt-1">Upload a PDF or scan to generate summary charts.</p>
                </div>
              ) : (
                memberReports.map(rep => {
                  const isSelected = activeReport?.id === rep.id;
                  return (
                    <button
                      key={rep.id}
                      onClick={() => setSelectedReportId(rep.id)}
                      className={`w-full text-left p-3 flex items-center justify-between rounded-lg transition mt-1 cursor-pointer ${
                        isSelected ? 'bg-teal-50/40 text-slate-900 font-semibold' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                          rep.status === 'Normal' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-rose-50 border-rose-100 text-rose-500'
                        }`}>
                          {rep.category === 'Imaging' ? <FileSpreadsheet className="w-4.5 h-4.5" /> : <FileText className="w-4.5 h-4.5" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate text-slate-900">{rep.title}</p>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{rep.date} &bull; {rep.fileSize}</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shrink-0 ${
                        rep.status === 'Normal' ? 'bg-emerald-50 text-emerald-800 border border-emerald-150' : 'bg-rose-50 text-rose-800 border border-rose-150'
                      }`}>
                        {rep.status}
                      </span>
                    </button>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Extraction detail display */}
        <div className="lg:col-span-7">
          {activeReport ? (
            <Card className="h-full flex flex-col justify-between">
              <div className="p-6 pb-4 border-b border-slate-100 space-y-4">
                {/* Header Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] font-bold bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded uppercase tracking-wider">
                      {activeReport.category}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 mt-1">{activeReport.title}</h2>
                    <p className="text-[10px] text-slate-400 mt-0.5">Scanned on: {activeReport.date}</p>
                  </div>
                  
                  {/* Share/Save icons */}
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setToastMessage('Report exported as PDF.')}
                      className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => setToastMessage('Secure sharing link copied to clipboard.')}
                      className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer transition"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Plain Summary */}
                <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 text-xs leading-relaxed text-slate-700">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Plain Language Translation</span>
                  <p>{activeReport.summary}</p>
                </div>
              </div>

              {/* Lab Values parameters */}
              <div className="p-6 space-y-6 flex-1">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Analyzed Biometrics</h3>
                  
                  <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                    {/* Table Header */}
                    <div className="grid grid-cols-12 bg-slate-50 border-b border-slate-200 p-2.5 font-bold text-slate-600">
                      <div className="col-span-5">Parameter</div>
                      <div className="col-span-3 text-right">Result</div>
                      <div className="col-span-4 text-right">Ref. Range</div>
                    </div>
                    {/* Table Body */}
                    <div className="divide-y divide-slate-100">
                      {activeReport.findings.map((f, i) => {
                        const isNormal = f.status === 'Normal';
                        return (
                          <div key={i} className="grid grid-cols-12 p-2.5 items-center">
                            <div className="col-span-5 font-medium text-slate-850 leading-tight">
                              {f.parameter}
                            </div>
                            <div className={`col-span-3 text-right font-bold ${
                              isNormal ? 'text-slate-800' : f.status === 'High' ? 'text-rose-600' : 'text-amber-600'
                            }`}>
                              {f.value} <span className="text-[10px] font-normal text-slate-400">{f.unit}</span>
                            </div>
                            <div className="col-span-4 text-right font-mono text-[10px] text-slate-500 flex items-center justify-end gap-1.5">
                              <span>{f.referenceRange}</span>
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isNormal ? 'bg-emerald-500' : f.status === 'High' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Questions for Physician */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Questions for your doctor:</span>
                  </h3>
                  <div className="space-y-2">
                    {activeReport.questionsForDoctor.map((q, i) => (
                      <div key={i} className="flex gap-2.5 p-3 rounded-lg border border-slate-100 bg-slate-50/50 text-xs text-slate-700 leading-normal">
                        <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <p>{q}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="h-full flex items-center justify-center p-8">
              <div className="text-center py-20 max-w-sm space-y-3">
                <FileCheck className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-sm font-bold text-slate-800">No Report Selected</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Select a medical report from the list on the left to see plain language translations, abnormal values tracking, and physician questions.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>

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
