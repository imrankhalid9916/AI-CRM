import React from 'react';
import { mockPatients } from '../data/mockData';
import { Search, Filter, UserPlus, Calendar, AlertCircle } from 'lucide-react';

export function Patients() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Patient Management</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage patient records, history, and engagement.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#e6396b] text-white rounded-lg text-sm font-medium hover:bg-[#d6285a] transition-all shadow-md hover:-translate-y-0.5">
            <UserPlus size={16} />
            Add Patient
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search patients by name or phone..." 
            className="w-full pl-10 pr-4 py-2 glass-input rounded-lg text-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm border border-white/60 text-gray-700 rounded-lg text-sm font-medium hover:bg-white/70 transition-all shadow-sm">
          <Filter size={16} />
          Filters
        </button>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="glass-table">
            <thead>
              <tr>
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Last Visit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Total Visits</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/20">
              {mockPatients.map((patient) => (
                <tr key={patient.id} className="glass-table-row">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 drop-shadow-sm">{patient.name}</div>
                    <div className="text-xs text-gray-600 mt-0.5">DOB: {patient.dob}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium">{patient.phone}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-700 font-medium">
                      <Calendar size={14} className="text-gray-500" />
                      {patient.lastVisit}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium shadow-sm border
                      ${patient.status === 'Active' ? 'bg-green-100/80 text-green-800 border-green-200/50' : 'bg-red-100/80 text-red-800 border-red-200/50'}
                    `}>
                      {patient.status === 'Inactive' && <AlertCircle size={12} />}
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium">{patient.totalVisits}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#e6396b] hover:text-[#d6285a] font-bold text-sm bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-lg transition-all shadow-sm mr-2">View</button>
                    <button className="text-gray-600 hover:text-gray-900 font-bold text-sm bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-lg transition-all shadow-sm">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
