import React, { useState } from 'react';
import { mockAppointments } from '../data/mockData';
import { Calendar as CalendarIcon, Clock, User, Plus, X, FileText, Activity, AlertCircle } from 'lucide-react';
import { Appointment } from '../data/mockData';

export function Appointments() {
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  return (
    <div className="space-y-6 max-w-7xl mx-auto relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Appointments</h1>
          <p className="text-sm text-gray-500 mt-1">Manage clinic schedules and doctor availability.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#e6396b] text-white rounded-lg text-sm font-medium hover:bg-[#d6285a] transition-colors">
          <Plus size={16} />
          New Appointment
        </button>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="p-5 border-b border-white/40 flex items-center justify-between bg-white/30 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-900">Today's Schedule</h2>
            <span className="px-2.5 py-1 bg-pink-100/80 backdrop-blur-sm text-[#e6396b] text-xs font-medium rounded-full border border-pink-200/50">
              {mockAppointments.length} Appointments
            </span>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium bg-white/60 backdrop-blur-sm border border-white/60 rounded-md shadow-sm hover:bg-white/80 transition-all">Today</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-white/50 rounded-md transition-all">Week</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-white/50 rounded-md transition-all">Month</button>
          </div>
        </div>
        
        <div className="divide-y divide-white/30">
          {mockAppointments.map((apt) => (
            <div 
              key={apt.id} 
              className="p-5 hover:bg-white/50 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              onClick={() => setSelectedAppointment(apt)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center shrink-0 text-[#e6396b] font-bold">
                  {apt.time.split(' ')[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{apt.patientName}</h3>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><User size={14} /> {apt.doctor}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {apt.time}</span>
                    <span className="flex items-center gap-1"><CalendarIcon size={14} /> {apt.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 sm:ml-auto">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                  ${apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : ''}
                  ${apt.status === 'Completed' ? 'bg-green-100 text-green-700' : ''}
                  ${apt.status === 'No-Show' ? 'bg-red-100 text-red-700' : ''}
                  ${apt.status === 'Cancelled' ? 'bg-gray-100 text-gray-700' : ''}
                `}>
                  {apt.status}
                </span>
                <span className="text-sm font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
                  {apt.type}
                </span>
                <button className="text-gray-400 hover:text-gray-600" onClick={(e) => e.stopPropagation()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-md">
          <div className="glass-modal rounded-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] transform transition-all">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/40 flex items-center justify-between bg-white/40 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-100/80 backdrop-blur-sm flex items-center justify-center text-[#e6396b] font-bold border border-pink-200/50 shadow-sm">
                  {selectedAppointment.patientName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 drop-shadow-sm">{selectedAppointment.patientName}</h2>
                  <p className="text-sm text-gray-600">{selectedAppointment.type} with {selectedAppointment.doctor}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedAppointment(null)}
                className="p-2 text-gray-500 hover:text-gray-800 hover:bg-white/50 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              
              {/* Appointment Info Cards */}
              <div className="grid grid-cols-3 gap-4">
                <div className="glass-card p-3 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <CalendarIcon size={14} />
                    <span className="text-xs font-medium uppercase tracking-wider">Date</span>
                  </div>
                  <p className="font-semibold text-gray-900">{selectedAppointment.date}</p>
                </div>
                <div className="glass-card p-3 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <Clock size={14} />
                    <span className="text-xs font-medium uppercase tracking-wider">Time</span>
                  </div>
                  <p className="font-semibold text-gray-900">{selectedAppointment.time}</p>
                </div>
                <div className="glass-card p-3 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <Activity size={14} />
                    <span className="text-xs font-medium uppercase tracking-wider">Status</span>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold mt-0.5 shadow-sm
                    ${selectedAppointment.status === 'Scheduled' ? 'bg-blue-100/80 text-blue-700 border border-blue-200/50' : ''}
                    ${selectedAppointment.status === 'Completed' ? 'bg-green-100/80 text-green-700 border border-green-200/50' : ''}
                    ${selectedAppointment.status === 'No-Show' ? 'bg-red-100/80 text-red-700 border border-red-200/50' : ''}
                    ${selectedAppointment.status === 'Cancelled' ? 'bg-gray-100/80 text-gray-700 border border-gray-200/50' : ''}
                  `}>
                    {selectedAppointment.status}
                  </span>
                </div>
              </div>

              {/* Detailed Sections */}
              <div className="space-y-4">
                
                {/* Patient History */}
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center gap-2">
                    <FileText size={16} className="text-gray-500" />
                    <label htmlFor="patient-history" className="font-semibold text-gray-900 text-sm">Patient History</label>
                  </div>
                  <div className="p-4">
                    <textarea 
                      id="patient-history"
                      className="w-full text-sm text-gray-700 leading-relaxed border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#e6396b] focus:border-transparent resize-y min-h-[100px]"
                      value={selectedAppointment.patientHistory || ''}
                      onChange={(e) => setSelectedAppointment({ ...selectedAppointment, patientHistory: e.target.value })}
                      placeholder="Enter patient history, past medical information, consultations, and treatments..."
                    />
                  </div>
                </div>

                {/* Doctor Notes */}
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-blue-50 border-b border-blue-100 flex items-center gap-2">
                    <User size={16} className="text-blue-600" />
                    <h3 className="font-semibold text-blue-900 text-sm">Doctor's Notes</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {selectedAppointment.doctorNotes || 'No notes added yet.'}
                    </p>
                  </div>
                </div>

                {/* Special Instructions */}
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-amber-50 border-b border-amber-100 flex items-center gap-2">
                    <AlertCircle size={16} className="text-amber-600" />
                    <h3 className="font-semibold text-amber-900 text-sm">Special Instructions</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {selectedAppointment.specialInstructions || 'None.'}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button 
                onClick={() => setSelectedAppointment(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-[#e6396b] rounded-lg hover:bg-[#d6285a] transition-colors">
                Edit Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
