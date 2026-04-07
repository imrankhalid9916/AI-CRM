export type LeadStatus = 'New' | 'Contacted' | 'Scheduled' | 'Converted' | 'Lost';
export type LeadSource = 'TikTok' | 'Instagram' | 'Snapchat' | 'Website';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  aiScore: number; // 0-100
  createdAt: string;
  assignedTo?: string;
  notes?: string;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  lastVisit: string;
  dob: string;
  status: 'Active' | 'Inactive';
  totalVisits: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  date: string;
  time: string;
  doctor: string;
  status: 'Scheduled' | 'Completed' | 'No-Show' | 'Cancelled';
  type: 'Consultation' | 'Follow-up' | 'Treatment';
  patientHistory?: string;
  doctorNotes?: string;
  specialInstructions?: string;
}

export interface CallAgent {
  id: string;
  name: string;
  status: 'Available' | 'On Call' | 'Offline' | 'Break';
  callsToday: number;
  avgDuration: string;
}

export const mockLeads: Lead[] = [
  { id: 'L001', name: 'Sarah Ahmed', phone: '+971 50 123 4567', source: 'Instagram', status: 'New', aiScore: 92, createdAt: '2026-04-07T08:30:00Z' },
  { id: 'L002', name: 'Mohammed Ali', phone: '+971 55 987 6543', source: 'TikTok', status: 'Contacted', aiScore: 78, createdAt: '2026-04-06T14:15:00Z', assignedTo: 'Agent 1' },
  { id: 'L003', name: 'Fatima Hassan', phone: '+971 52 456 7890', source: 'Snapchat', status: 'Scheduled', aiScore: 85, createdAt: '2026-04-05T09:45:00Z', assignedTo: 'Agent 2' },
  { id: 'L004', name: 'Omar Khalid', phone: '+971 56 321 0987', source: 'Website', status: 'New', aiScore: 45, createdAt: '2026-04-07T10:00:00Z' },
  { id: 'L005', name: 'Aisha Rahman', phone: '+971 54 789 0123', source: 'Instagram', status: 'Converted', aiScore: 95, createdAt: '2026-04-01T11:20:00Z', assignedTo: 'Agent 1' },
];

export const mockPatients: Patient[] = [
  { id: 'P001', name: 'Zayed Al Mansoori', phone: '+971 50 111 2222', lastVisit: '2026-02-15', dob: '1985-04-10', status: 'Inactive', totalVisits: 5 },
  { id: 'P002', name: 'Layla Ibrahim', phone: '+971 55 333 4444', lastVisit: '2026-03-20', dob: '1990-08-22', status: 'Active', totalVisits: 2 },
  { id: 'P003', name: 'Tariq Saeed', phone: '+971 52 555 6666', lastVisit: '2026-01-10', dob: '1978-11-05', status: 'Inactive', totalVisits: 8 },
  { id: 'P004', name: 'Nour Al Suwaidi', phone: '+971 56 777 8888', lastVisit: '2026-04-01', dob: '1995-04-08', status: 'Active', totalVisits: 1 },
];

export const mockAppointments: Appointment[] = [
  { 
    id: 'A001', 
    patientName: 'Fatima Hassan', 
    date: '2026-04-08', 
    time: '10:00 AM', 
    doctor: 'Dr. Smith', 
    status: 'Scheduled', 
    type: 'Consultation',
    patientHistory: 'No major prior medical conditions. Mild seasonal allergies.',
    doctorNotes: 'Patient complains of frequent headaches. Need to check blood pressure and suggest an eye exam.',
    specialInstructions: 'Please ensure patient brings previous medical records.'
  },
  { 
    id: 'A002', 
    patientName: 'Layla Ibrahim', 
    date: '2026-04-08', 
    time: '11:30 AM', 
    doctor: 'Dr. Jones', 
    status: 'Scheduled', 
    type: 'Treatment',
    patientHistory: 'Diagnosed with Type 2 Diabetes in 2024. Currently on Metformin.',
    doctorNotes: 'Routine checkup for diabetes management. Blood sugar levels have been stable.',
    specialInstructions: 'Fasting required for blood tests.'
  },
  { 
    id: 'A003', 
    patientName: 'Nour Al Suwaidi', 
    date: '2026-04-07', 
    time: '09:00 AM', 
    doctor: 'Dr. Smith', 
    status: 'Completed', 
    type: 'Follow-up',
    patientHistory: 'Recent surgery for appendicitis (March 2026).',
    doctorNotes: 'Incision is healing well. No signs of infection. Patient can resume normal activities gradually.',
    specialInstructions: 'Schedule another follow-up in 3 months if any pain persists.'
  },
];

export const mockAgents: CallAgent[] = [
  { id: 'AG1', name: 'Agent 1 (Sarah)', status: 'Available', callsToday: 45, avgDuration: '3m 12s' },
  { id: 'AG2', name: 'Agent 2 (Ahmed)', status: 'On Call', callsToday: 38, avgDuration: '4m 05s' },
  { id: 'AG3', name: 'Agent 3 (Reem)', status: 'Break', callsToday: 22, avgDuration: '2m 50s' },
  { id: 'AG4', name: 'Agent 4 (Khalid)', status: 'Offline', callsToday: 0, avgDuration: '0m 00s' },
];

export const aiAlerts = [
  { id: 1, type: 'warning', message: '5 patients have been inactive for over 45 days. Recommended action: Send re-engagement SMS campaign.' },
  { id: 2, type: 'info', message: '3 upcoming patient birthdays this week. Automated greetings scheduled.' },
  { id: 3, type: 'action', message: 'High-scoring lead (Sarah Ahmed, Score: 92) from Instagram needs immediate follow-up.' },
  { id: 4, type: 'insight', message: 'TikTok campaigns are showing a 25% higher conversion rate this week compared to last week.' },
];
