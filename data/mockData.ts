import { FamilyMember, MedicalReport, Medication, Appointment, VitalLog, Hospital } from '../types';

export const mockFamilyMembers: FamilyMember[] = [
  {
    id: 'pooja',
    name: 'Pooja Sharma',
    relationship: 'Self',
    age: 34,
    gender: 'Female',
    bloodGroup: 'O+',
    allergies: ['Penicillin', 'Sulfa drugs'],
    chronicConditions: ['Mild Asthma', 'Allergic Rhinitis'],
    height: 168,
    weight: 64,
    avatar: 'PS',
    emergencyContact: {
      name: 'Amit Sharma',
      relationship: 'Spouse',
      phone: '+91 98100 12345'
    }
  },
  {
    id: 'amit',
    name: 'Amit Sharma',
    relationship: 'Spouse',
    age: 36,
    gender: 'Male',
    bloodGroup: 'A+',
    allergies: ['Peanuts', 'Shellfish'],
    chronicConditions: ['None'],
    height: 180,
    weight: 82,
    avatar: 'AS',
    emergencyContact: {
      name: 'Pooja Sharma',
      relationship: 'Spouse',
      phone: '+91 98100 54321'
    }
  },
  {
    id: 'savitri',
    name: 'Savitri Sharma',
    relationship: 'Mother',
    age: 62,
    gender: 'Female',
    bloodGroup: 'B-',
    allergies: ['Aspirin'],
    chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
    height: 160,
    weight: 70,
    avatar: 'SS',
    emergencyContact: {
      name: 'Pooja Sharma',
      relationship: 'Daughter',
      phone: '+91 98100 54321'
    }
  },
  {
    id: 'ananya',
    name: 'Ananya Sharma',
    relationship: 'Daughter',
    age: 6,
    gender: 'Female',
    bloodGroup: 'O+',
    allergies: ['Dust mites', 'Dairy (mild intolerance)'],
    chronicConditions: ['Eczema'],
    height: 115,
    weight: 20,
    avatar: 'AN',
    emergencyContact: {
      name: 'Pooja Sharma',
      relationship: 'Mother',
      phone: '+91 98100 54321'
    }
  }
];

export const mockMedicalReports: MedicalReport[] = [
  {
    id: 'rep-001',
    memberId: 'pooja',
    title: 'Complete Blood Count (CBC) Panel',
    date: '2026-06-15',
    category: 'Blood Work',
    status: 'Normal',
    summary: 'All hematological parameters are within standard physiological limits. No signs of anemia, infection, or abnormal bleeding tendencies.',
    findings: [
      { parameter: 'White Blood Cell (WBC)', value: '6.5', unit: 'x10^3/uL', status: 'Normal', referenceRange: '4.5 - 11.0' },
      { parameter: 'Red Blood Cell (RBC)', value: '4.45', unit: 'x10^6/uL', status: 'Normal', referenceRange: '3.80 - 5.10' },
      { parameter: 'Hemoglobin', value: '13.8', unit: 'g/dL', status: 'Normal', referenceRange: '11.7 - 15.5' },
      { parameter: 'Hematocrit', value: '41.2', unit: '%', status: 'Normal', referenceRange: '35.0 - 45.0' },
      { parameter: 'Platelets', value: '254', unit: 'x10^3/uL', status: 'Normal', referenceRange: '150 - 450' }
    ],
    questionsForDoctor: [
      'Is my iron level okay, or should I continue with standard daily multivitamins like Zincovit?',
      'How often should this test be repeated?'
    ],
    fileSize: '420 KB'
  },
  {
    id: 'rep-002',
    memberId: 'pooja',
    title: 'Comprehensive Metabolic Panel (CMP)',
    date: '2026-06-18',
    category: 'Blood Work',
    status: 'Abnormal',
    summary: 'Renal, hepatic, and electrolyte panels are within normal ranges. However, findings indicate a borderline elevated Cholesterol level and mild Vitamin D insufficiency, suggesting dietary adjustments and supplementation.',
    findings: [
      { parameter: 'Fasting Blood Glucose', value: '92', unit: 'mg/dL', status: 'Normal', referenceRange: '70 - 99' },
      { parameter: 'BUN (Blood Urea Nitrogen)', value: '14', unit: 'mg/dL', status: 'Normal', referenceRange: '7 - 20' },
      { parameter: 'Creatinine', value: '0.82', unit: 'mg/dL', status: 'Normal', referenceRange: '0.50 - 1.10' },
      { parameter: 'Total Cholesterol', value: '215', unit: 'mg/dL', status: 'High', referenceRange: '< 200' },
      { parameter: '25-Hydroxy Vitamin D', value: '22', unit: 'ng/mL', status: 'Low', referenceRange: '30 - 100' },
      { parameter: 'Calcium', value: '9.4', unit: 'mg/dL', status: 'Normal', referenceRange: '8.6 - 10.2' },
      { parameter: 'Potassium', value: '4.1', unit: 'mEq/L', status: 'Normal', referenceRange: '3.5 - 5.1' }
    ],
    questionsForDoctor: [
      'What Vitamin D3 weekly capsule or daily supplement dosage do you recommend based on my 22 ng/mL level?',
      'Are dietary modifications sufficient to reduce my total cholesterol of 215, or is further testing needed?'
    ],
    fileSize: '680 KB'
  },
  {
    id: 'rep-003',
    memberId: 'savitri',
    title: 'Lipid and Glucose Surveillance Panel',
    date: '2026-06-20',
    category: 'Blood Work',
    status: 'Abnormal',
    summary: 'The lipid profile shows elevated Low-Density Lipoproteins (LDL) and high Triglycerides. Fasting Blood Glucose is also slightly elevated, corresponding with current medical therapy for hypertension and diabetes. Continued medication compliance and dietary restriction are advised.',
    findings: [
      { parameter: 'Fasting Glucose', value: '118', unit: 'mg/dL', status: 'High', referenceRange: '70 - 99' },
      { parameter: 'Hemoglobin A1c', value: '6.4', unit: '%', status: 'High', referenceRange: '< 5.7 (Diabetes >= 6.5)' },
      { parameter: 'Total Cholesterol', value: '240', unit: 'mg/dL', status: 'High', referenceRange: '< 200' },
      { parameter: 'LDL Cholesterol', value: '148', unit: 'mg/dL', status: 'High', referenceRange: '< 100' },
      { parameter: 'HDL Cholesterol', value: '42', unit: 'mg/dL', status: 'Normal', referenceRange: '> 40' },
      { parameter: 'Triglycerides', value: '250', unit: 'mg/dL', status: 'High', referenceRange: '< 150' }
    ],
    questionsForDoctor: [
      'Should we consider adjusting my Glycomet (Metformin) or Telma 40 dosage given these numbers?',
      'How does my A1c of 6.4% compare to my last test?'
    ],
    fileSize: '512 KB'
  },
  {
    id: 'rep-004',
    memberId: 'amit',
    title: 'Chest X-Ray (Posterior-Anterior View)',
    date: '2026-01-10',
    category: 'Imaging',
    status: 'Normal',
    summary: 'Heart size and pulmonary vascularity are normal. The lungs are clear without any focal consolidation, pleural effusion, or pneumothorax. Bony thorax is intact.',
    findings: [
      { parameter: 'Cardiothoracic Ratio', value: 'Normal', unit: '-', status: 'Normal', referenceRange: '< 0.50' },
      { parameter: 'Pulmonary Fields', value: 'Clear', unit: '-', status: 'Normal', referenceRange: 'Clear of infiltrates' },
      { parameter: 'Pleural Space', value: 'Clear', unit: '-', status: 'Normal', referenceRange: 'No effusions' }
    ],
    questionsForDoctor: [
      'Confirming that the persistent winter cough I had in January has no structural correlates on this scan?'
    ],
    fileSize: '2.4 MB'
  }
];

export const mockMedications: Medication[] = [
  {
    id: 'med-001',
    memberId: 'pooja',
    name: 'Asthalin Inhaler (100mcg)',
    dosage: '2 puffs',
    timing: { morning: false, afternoon: false, night: false }, // As needed
    foodRelation: 'any',
    duration: 'As needed',
    startDate: '2026-02-10',
    reminderStatus: false,
    active: true,
    refillReminder: true,
    pillsRemaining: 45,
    totalPills: 200,
    logs: []
  },
  {
    id: 'med-002',
    memberId: 'pooja',
    name: 'Zincovit Multivitamin',
    dosage: '1 tablet',
    timing: { morning: true, afternoon: false, night: false },
    foodRelation: 'after',
    duration: 'Ongoing',
    startDate: '2026-06-20',
    reminderStatus: true,
    active: true,
    refillReminder: false,
    pillsRemaining: 18,
    totalPills: 30,
    logs: [
      { date: '2026-07-01', timeOfDay: 'morning', taken: true },
      { date: '2026-07-02', timeOfDay: 'morning', taken: true }
    ]
  },
  {
    id: 'med-003',
    memberId: 'savitri',
    name: 'Telma 40 (Telmisartan 40mg)',
    dosage: '1 tablet',
    timing: { morning: true, afternoon: false, night: false },
    foodRelation: 'before',
    duration: 'Ongoing',
    startDate: '2025-10-15',
    reminderStatus: true,
    active: true,
    refillReminder: true,
    pillsRemaining: 8,
    totalPills: 30,
    logs: [
      { date: '2026-07-01', timeOfDay: 'morning', taken: true },
      { date: '2026-07-02', timeOfDay: 'morning', taken: true }
    ]
  },
  {
    id: 'med-004',
    memberId: 'savitri',
    name: 'Glycomet 500mg (Metformin)',
    dosage: '1 tablet',
    timing: { morning: false, afternoon: false, night: true },
    foodRelation: 'after',
    duration: 'Ongoing',
    startDate: '2025-10-15',
    reminderStatus: true,
    active: true,
    refillReminder: false,
    pillsRemaining: 22,
    totalPills: 30,
    logs: [
      { date: '2026-07-01', timeOfDay: 'night', taken: true },
      { date: '2026-07-02', timeOfDay: 'night', taken: false } // Missed or pending
    ]
  },
  {
    id: 'med-005',
    memberId: 'ananya',
    name: 'Desowen Lotion 0.05% (Desonide)',
    dosage: 'Thin layer application',
    timing: { morning: true, afternoon: false, night: true },
    foodRelation: 'any',
    duration: '7 days',
    startDate: '2026-06-29',
    reminderStatus: true,
    active: true,
    refillReminder: false,
    pillsRemaining: 1,
    totalPills: 1,
    logs: [
      { date: '2026-07-01', timeOfDay: 'morning', taken: true },
      { date: '2026-07-01', timeOfDay: 'night', taken: true },
      { date: '2026-07-02', timeOfDay: 'morning', taken: true }
    ]
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-001',
    memberId: 'pooja',
    doctorName: 'Dr. Rajesh Mehta',
    specialty: 'Family Medicine',
    date: '2026-07-10',
    time: '10:00 AM',
    type: 'In-Person Visit',
    status: 'Upcoming',
    location: 'Suite 300, Max Medical Centre, Noida Sector 62',
    fee: '₹500',
    rating: 4.9,
    notes: 'Routine check-up and discussion of recent metabolic panel findings.'
  },
  {
    id: 'apt-002',
    memberId: 'pooja',
    doctorName: 'Dr. Vivek Gupta',
    specialty: 'Allergy & Immunology',
    date: '2026-05-14',
    time: '02:30 PM',
    type: 'In-Person Visit',
    status: 'Completed',
    location: 'Apollo Clinic, Building B, Indirapuram',
    fee: '₹800',
    rating: 4.7,
    notes: 'Completed patch tests. Confirmed mild reaction to dust mites. Advised on environmental control.'
  },
  {
    id: 'apt-003',
    memberId: 'savitri',
    doctorName: 'Dr. Sunita Rao',
    specialty: 'Cardiology',
    date: '2026-07-15',
    time: '11:30 AM',
    type: 'In-Person Visit',
    status: 'Upcoming',
    location: 'Fortis Escorts Heart Institute, Okhla, Suite 104',
    fee: '₹1,200',
    rating: 5.0,
    notes: 'Cardiac status assessment, monitoring of hypertension, and lipid levels.'
  },
  {
    id: 'apt-004',
    memberId: 'savitri',
    doctorName: 'Dr. Priyan Sharma',
    specialty: 'Endocrinology',
    date: '2026-06-05',
    time: '09:00 AM',
    type: 'In-Person Visit',
    status: 'Completed',
    location: 'Diabetes & Thyroid Clinic, Sector 18, Noida',
    fee: '₹700',
    rating: 4.8,
    notes: 'Reviewed A1c (6.4%). Stated diabetes is well managed under diet and metformin.'
  },
  {
    id: 'apt-005',
    memberId: 'ananya',
    doctorName: 'Dr. Alok Sen',
    specialty: 'Pediatrics',
    date: '2026-07-06',
    time: '03:15 PM',
    type: 'Online Video',
    status: 'Upcoming',
    location: 'MediMate Telehealth Platform',
    fee: '₹600',
    rating: 4.9,
    notes: 'Follow-up on Ananya\'s eczema progression and lotion response.'
  }
];

export const mockVitalLogs: VitalLog[] = [
  // Pooja Sharma
  { id: 'v-p-1', memberId: 'pooja', date: '2026-06-26', bpSystolic: 118, bpDiastolic: 78, sugar: 92, weight: 64.2, hydration: 1800, heartRate: 68 },
  { id: 'v-p-2', memberId: 'pooja', date: '2026-06-27', bpSystolic: 120, bpDiastolic: 80, sugar: 94, weight: 64.1, hydration: 2000, heartRate: 70 },
  { id: 'v-p-3', memberId: 'pooja', date: '2026-06-28', bpSystolic: 117, bpDiastolic: 79, sugar: 90, weight: 64.0, hydration: 1600, heartRate: 67 },
  { id: 'v-p-4', memberId: 'pooja', date: '2026-06-29', bpSystolic: 121, bpDiastolic: 81, sugar: 96, weight: 64.3, hydration: 2200, heartRate: 72 },
  { id: 'v-p-5', memberId: 'pooja', date: '2026-06-30', bpSystolic: 119, bpDiastolic: 78, sugar: 91, weight: 64.0, hydration: 1900, heartRate: 69 },
  { id: 'v-p-6', memberId: 'pooja', date: '2026-07-01', bpSystolic: 118, bpDiastolic: 77, sugar: 89, weight: 63.9, hydration: 2100, heartRate: 66 },
  { id: 'v-p-7', memberId: 'pooja', date: '2026-07-02', bpSystolic: 120, bpDiastolic: 78, sugar: 92, weight: 63.8, hydration: 2000, heartRate: 68 },

  // Savitri Sharma (Hypertensive, diabetic)
  { id: 'v-s-1', memberId: 'savitri', date: '2026-06-26', bpSystolic: 138, bpDiastolic: 88, sugar: 118, weight: 70.5, hydration: 1200, heartRate: 74 },
  { id: 'v-s-2', memberId: 'savitri', date: '2026-06-27', bpSystolic: 135, bpDiastolic: 85, sugar: 122, weight: 70.4, hydration: 1400, heartRate: 76 },
  { id: 'v-s-3', memberId: 'savitri', date: '2026-06-28', bpSystolic: 140, bpDiastolic: 90, sugar: 125, weight: 70.6, hydration: 1100, heartRate: 78 },
  { id: 'v-s-4', memberId: 'savitri', date: '2026-06-29', bpSystolic: 136, bpDiastolic: 87, sugar: 115, weight: 70.3, hydration: 1500, heartRate: 73 },
  { id: 'v-s-5', memberId: 'savitri', date: '2026-06-30', bpSystolic: 134, bpDiastolic: 84, sugar: 120, weight: 70.2, hydration: 1300, heartRate: 72 },
  { id: 'v-s-6', memberId: 'savitri', date: '2026-07-01', bpSystolic: 132, bpDiastolic: 82, sugar: 112, weight: 70.1, hydration: 1600, heartRate: 70 },
  { id: 'v-s-7', memberId: 'savitri', date: '2026-07-02', bpSystolic: 135, bpDiastolic: 84, sugar: 116, weight: 70.0, hydration: 1500, heartRate: 71 }
];

export const mockHospitals: Hospital[] = [
  {
    id: 'hosp-001',
    name: 'Max Super Speciality Hospital',
    type: 'Hospital',
    distance: '1.2 km',
    rating: 4.8,
    address: 'Plot No. A-1, Sector 62, Noida, Uttar Pradesh 201301',
    phone: '+91 120 401 2000',
    openStatus: 'Open 24 Hours',
    emergencyCare: true,
    services: ['24/7 ER', 'Cardiac Trauma Care', 'Neurology Wing', 'Pediatric ICU', 'Diagnostics Services']
  },
  {
    id: 'hosp-002',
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
    id: 'hosp-003',
    name: 'Ananda Kids Pediatrics Care',
    type: 'Clinic',
    distance: '1.5 km',
    rating: 4.9,
    address: 'Sector 50, Noida, Uttar Pradesh 201301',
    phone: '+91 120 456 7890',
    openStatus: 'Open: 9:00 AM - 5:00 PM',
    emergencyCare: false,
    services: ['Well-child visits', 'Immunizations', 'Growth Screening', 'School Physicals']
  },
  {
    id: 'hosp-004',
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
    id: 'hosp-005',
    name: 'Dr Lal PathLabs Diagnostics',
    type: 'Diagnostic Lab',
    distance: '2.1 km',
    rating: 4.3,
    address: 'Shop No. 5, Block C Market, Sector 18, Noida 201301',
    phone: '+91 11 3988 5050',
    openStatus: 'Open: 7:00 AM - 4:00 PM',
    emergencyCare: false,
    services: ['Blood test collection', 'Urine assays', 'Sugar Panels', 'Thyroid Profile', 'A1c Tests']
  }
];
