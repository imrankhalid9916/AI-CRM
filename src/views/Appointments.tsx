import React, { useState } from 'react';
import { mockAppointments, mockDoctors } from '../data/mockData';
import { Calendar as CalendarIcon, Clock, User, Plus, X, FileText, Activity, AlertCircle, MapPin } from 'lucide-react';
import { Appointment } from '../data/mockData';
import { cn } from '../lib/utils';

export function Appointments() {
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  return (
    <div className="space-y-6 max-w-7xl mx-auto relative pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white tracking-tight">Appointments</h1>
          <p className="text-sm text-gray-400 mt-1">Manage clinic schedules and doctor availability.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium hover:bg-purple-500/20 transition-all shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]">
          <Plus size={16} />
          New Appointment
        </button>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between bg-navy-800/40 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-heading font-bold text-white">Today's Schedule</h2>
            <span className="px-2.5 py-1 bg-purple-500/10 text-purple-400 text-xs font-bold rounded-full border border-purple-500/20">
              {mockAppointments.length} Appointments
            </span>
          </div>
          <div className="flex gap-2 bg-navy-800/50 p-1 rounded-lg border border-white/5">
            <button className="px-3 py-1.5 text-sm font-medium bg-white/10 text-white rounded-md shadow-sm transition-all">Today</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-300 hover:bg-white/5 rounded-md transition-all">Week</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-300 hover:bg-white/5 rounded-md transition-all">Month</button>
          </div>
        </div>
        
        <div className="divide-y divide-white/5">
          {mockAppointments.map((apt) => (
            <div 
              key={apt.id} 
              className="p-5 hover:bg-white/5 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group"
              onClick={() => setSelectedAppointment(apt)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0 text-purple-400 font-bold border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                  {apt.time.split(' ')[0]}
                </div>
                <div>
                  <h3 className="font-medium text-white">{apt.patientName}</h3>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500 font-mono">
                    <span className="flex items-center gap-1"><User size={14} className="text-cyan-glow" /> {apt.doctor}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} className="text-emerald-glow" /> {apt.branch}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {apt.time}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 sm:ml-auto">
                <span className={cn(
                  "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border",
                  apt.status === 'Scheduled' ? "bg-cyan-glow/10 text-cyan-glow border-cyan-glow/20" :
                  apt.status === 'Completed' ? "bg-emerald-glow/10 text-emerald-glow border-emerald-glow/20" :
                  apt.status === 'No-Show' ? "bg-red-500/10 text-red-400 border-red-500/20" :
                  "bg-gray-500/10 text-gray-400 border-gray-500/20"
                )}>
                  {apt.status}
                </span>
                <span className="text-xs font-medium text-gray-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  {apt.type}
                </span>
                <button className="text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100" onClick={(e) => e.stopPropagation()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm">
          <div className="glass-modal rounded-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] transform transition-all border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-navy-800/60 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                  {selectedAppointment.patientName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-heading font-bold text-white">{selectedAppointment.patientName}</h2>
                  <p className="text-sm text-gray-400">{selectedAppointment.type} with {selectedAppointment.doctor}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedAppointment(null)}
                className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto hide-scrollbar space-y-6">
              
              {/* Status & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 rounded-xl">
                  <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Status</p>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-2 h-2 rounded-full shadow-sm",
                      selectedAppointment.status === 'Scheduled' ? "bg-cyan-glow" :
                      selectedAppointment.status === 'Completed' ? "bg-emerald-glow" :
                      selectedAppointment.status === 'No-Show' ? "bg-red-500" :
                      "bg-gray-500"
                    )}></span>
                    <span className="font-medium text-white">{selectedAppointment.status}</span>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-xl">
                  <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Date & Time</p>
                  <div className="flex items-center gap-2 text-white font-mono">
                    <CalendarIcon size={16} className="text-purple-400" />
                    <span>{selectedAppointment.date} at {selectedAppointment.time}</span>
                  </div>
                </div>
              </div>

              {/* Doctor Assignment */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Assigned Doctor</label>
                <div className="relative">
                  <select 
                    className="w-full appearance-none glass-input py-2.5 pl-10 pr-8 rounded-xl text-sm"
                    defaultValue={selectedAppointment.doctor}
                  >
                    {mockDoctors.map(doc => (
                      <option key={doc.id} value={doc.name} className="bg-navy-800 text-white">{doc.name} ({doc.specialty})</option>
                    ))}
                  </select>
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-glow" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              {/* Patient Notes */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <FileText size={16} className="text-gold-glow" />
                  Clinical Notes
                </label>
                <textarea 
                  className="w-full glass-input p-3 rounded-xl text-sm min-h-[100px] resize-none"
                  placeholder="Add notes about the patient's condition, previous visits, or specific requests..."
                  defaultValue="Patient reported mild discomfort in the lower back during the initial consultation. Follow-up required to assess progress after prescribed exercises."
                ></textarea>
              </div>

              {/* AI Insights for this appointment */}
              <div className="bg-cyan-glow/5 border border-cyan-glow/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity size={16} className="text-cyan-glow" />
                  <h4 className="text-sm font-bold text-cyan-glow">AI Preparation Insight</h4>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Based on the patient's history, they have a 85% likelihood of proceeding with the recommended treatment plan. Ensure all documentation is prepared in advance.
                </p>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-white/5 bg-navy-800/60 backdrop-blur-md flex items-center justify-end gap-3">
              <button 
                onClick={() => setSelectedAppointment(null)}
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg text-sm font-bold hover:bg-purple-500/30 transition-all shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
