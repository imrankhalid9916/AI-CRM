import React from 'react';
import { PhoneCall, Phone, PhoneOff, Clock, UserCheck, AlertCircle } from 'lucide-react';
import { mockAgents } from '../data/mockData';

export function CallCenter() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Call Center Operations</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor agent status and manage call queues across all branches.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
            <Phone size={16} />
            Make Call
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Active Queue */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <PhoneCall size={32} />
          </div>
          <h3 className="text-3xl font-bold text-gray-900">4</h3>
          <p className="text-sm text-gray-500 mt-1">Callers in Queue</p>
          <p className="text-xs text-amber-600 font-medium mt-2 flex items-center gap-1">
            <AlertCircle size={14} /> Longest wait: 4m 12s
          </p>
        </div>

        {/* Available Agents */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
            <UserCheck size={32} />
          </div>
          <h3 className="text-3xl font-bold text-gray-900">
            {mockAgents.filter(a => a.status === 'Available').length}
            <span className="text-lg text-gray-400 font-normal"> / {mockAgents.length}</span>
          </h3>
          <p className="text-sm text-gray-500 mt-1">Agents Available</p>
        </div>

        {/* Avg Duration */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
            <Clock size={32} />
          </div>
          <h3 className="text-3xl font-bold text-gray-900">3m 45s</h3>
          <p className="text-sm text-gray-500 mt-1">Average Call Duration</p>
        </div>
      </div>

      {/* Agents Status */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Agent Status</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Agent Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Calls Today</th>
                <th className="px-6 py-4">Avg Duration</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockAgents.map((agent) => (
                <tr key={agent.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{agent.name}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
                      ${agent.status === 'Available' ? 'bg-green-100 text-green-700' : ''}
                      ${agent.status === 'On Call' ? 'bg-blue-100 text-blue-700' : ''}
                      ${agent.status === 'Break' ? 'bg-amber-100 text-amber-700' : ''}
                      ${agent.status === 'Offline' ? 'bg-gray-100 text-gray-700' : ''}
                    `}>
                      <span className={`w-1.5 h-1.5 rounded-full 
                        ${agent.status === 'Available' ? 'bg-green-500' : ''}
                        ${agent.status === 'On Call' ? 'bg-blue-500 animate-pulse' : ''}
                        ${agent.status === 'Break' ? 'bg-amber-500' : ''}
                        ${agent.status === 'Offline' ? 'bg-gray-500' : ''}
                      `}></span>
                      {agent.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{agent.callsToday}</td>
                  <td className="px-6 py-4 text-gray-600">{agent.avgDuration}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-blue-600 transition-colors" title="Listen In">
                      <PhoneOff size={18} />
                    </button>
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
