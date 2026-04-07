import React from 'react';
import { PhoneCall, Phone, PhoneOff, Clock, UserCheck, AlertCircle, MapPin } from 'lucide-react';
import { mockAgents } from '../data/mockData';
import { cn } from '../lib/utils';

export function CallCenter() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white tracking-tight">Call Center Operations</h1>
          <p className="text-sm text-gray-400 mt-1">Monitor agent status and manage call queues across all branches.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/30 rounded-lg text-sm font-medium hover:bg-emerald-glow/20 transition-all shadow-[0_0_15px_rgba(0,229,160,0.15)] hover:shadow-[0_0_20px_rgba(0,229,160,0.3)]">
            <Phone size={16} />
            Make Call
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Active Queue */}
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-glow/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="w-16 h-16 bg-cyan-glow/10 text-cyan-glow rounded-full flex items-center justify-center mb-4 border border-cyan-glow/20 shadow-[0_0_15px_rgba(0,212,255,0.2)]">
            <PhoneCall size={32} />
          </div>
          <h3 className="text-4xl font-mono font-bold text-white neon-text-cyan mb-1">4</h3>
          <p className="text-sm text-gray-400 font-medium">Callers in Queue</p>
          <p className="text-xs text-red-400 font-bold mt-3 flex items-center gap-1 bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20">
            <AlertCircle size={14} /> Longest wait: 4m 12s
          </p>
        </div>

        {/* Available Agents */}
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-glow/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="w-16 h-16 bg-emerald-glow/10 text-emerald-glow rounded-full flex items-center justify-center mb-4 border border-emerald-glow/20 shadow-[0_0_15px_rgba(0,229,160,0.2)]">
            <UserCheck size={32} />
          </div>
          <h3 className="text-4xl font-mono font-bold text-white neon-text-emerald mb-1">
            {mockAgents.filter(a => a.status === 'Available').length}
            <span className="text-xl text-gray-500 font-normal"> / {mockAgents.length}</span>
          </h3>
          <p className="text-sm text-gray-400 font-medium">Agents Available</p>
        </div>

        {/* Avg Duration */}
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mb-4 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Clock size={32} />
          </div>
          <h3 className="text-4xl font-mono font-bold text-white mb-1" style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.5)' }}>3m 45s</h3>
          <p className="text-sm text-gray-400 font-medium">Average Call Duration</p>
        </div>
      </div>

      {/* Agents Status */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between bg-navy-800/40 backdrop-blur-sm">
          <h2 className="text-lg font-heading font-bold text-white">Agent Status</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="glass-table">
            <thead>
              <tr>
                <th className="px-6 py-4">Agent Name</th>
                <th className="px-6 py-4">Branch</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Calls Today</th>
                <th className="px-6 py-4">Avg Duration</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockAgents.map((agent, i) => (
                <tr key={agent.id} className="glass-table-row group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={`https://picsum.photos/seed/agent${i}/100/100`} alt={agent.name} className="w-8 h-8 rounded-full object-cover border border-white/10" />
                      <span className="font-medium text-white">{agent.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                      <MapPin size={14} className="text-cyan-glow" />
                      {agent.branch}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border",
                      agent.status === 'Available' ? "bg-emerald-glow/10 text-emerald-glow border-emerald-glow/20" :
                      agent.status === 'On Call' ? "bg-red-500/10 text-red-400 border-red-500/20" :
                      agent.status === 'Wrap-up' ? "bg-gold-glow/10 text-gold-glow border-gold-glow/20" :
                      "bg-gray-500/10 text-gray-400 border-gray-500/20"
                    )}>
                      <span className={cn(
                        "w-1.5 h-1.5 rounded-full shadow-sm",
                        agent.status === 'Available' ? "bg-emerald-glow" :
                        agent.status === 'On Call' ? "bg-red-500 animate-pulse" :
                        agent.status === 'Wrap-up' ? "bg-gold-glow" :
                        "bg-gray-500"
                      )}></span>
                      {agent.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300 font-mono">{agent.callsToday}</td>
                  <td className="px-6 py-4 text-gray-300 font-mono">{agent.avgDuration}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-500 hover:text-cyan-glow transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-lg opacity-0 group-hover:opacity-100" title="Listen In">
                      <PhoneOff size={16} />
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
