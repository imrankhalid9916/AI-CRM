import React, { useState } from 'react';
import { mockLeads, LeadStatus } from '../data/mockData';
import { Search, Filter, Plus, MoreHorizontal, BrainCircuit } from 'lucide-react';

export function Leads() {
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');

  const columns: LeadStatus[] = ['New', 'Contacted', 'Scheduled', 'Converted', 'Lost'];

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Leads Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track your incoming leads from all channels.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/40 backdrop-blur-sm border border-white/60 p-1 rounded-lg shadow-sm">
            <button 
              onClick={() => setViewMode('board')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'board' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'}`}
            >
              Board
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'}`}
            >
              List
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#e6396b] text-white rounded-lg text-sm font-medium hover:bg-[#d6285a] transition-all shadow-md hover:-translate-y-0.5">
            <Plus size={16} />
            Add Lead
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search leads by name, phone, or source..." 
            className="w-full pl-10 pr-4 py-2 glass-input rounded-lg text-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm border border-white/60 text-gray-700 rounded-lg text-sm font-medium hover:bg-white/70 transition-all shadow-sm">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'board' && (
        <div className="flex-1 flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          {columns.map((status) => {
            const columnLeads = mockLeads.filter(l => l.status === status);
            return (
              <div key={status} className="flex-1 min-w-[280px] flex flex-col glass-panel rounded-xl">
                <div className="p-3 border-b border-white/40 flex items-center justify-between bg-white/30 backdrop-blur-sm rounded-t-xl">
                  <h3 className="font-semibold text-gray-900 text-sm drop-shadow-sm">{status}</h3>
                  <span className="bg-white/50 border border-white/60 text-gray-800 text-xs font-medium px-2 py-0.5 rounded-full shadow-sm">
                    {columnLeads.length}
                  </span>
                </div>
                <div className="p-3 flex-1 overflow-y-auto flex flex-col gap-3 hide-scrollbar">
                  {columnLeads.map(lead => (
                    <div key={lead.id} className="glass-card p-4 rounded-lg cursor-pointer group">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{lead.name}</h4>
                        <button className="text-gray-400 hover:text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">{lead.phone}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-medium bg-white/50 border border-white/60 shadow-sm text-gray-700 uppercase tracking-wider">
                          {lead.source}
                        </span>
                        <div className="flex items-center gap-1.5 bg-white/40 px-2 py-1 rounded-full shadow-inner border border-white/50" title="AI Lead Score">
                          <BrainCircuit size={14} className={lead.aiScore >= 80 ? 'text-green-500' : lead.aiScore >= 50 ? 'text-amber-500' : 'text-red-500'} />
                          <span className="text-xs font-bold text-gray-800">{lead.aiScore}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {columnLeads.length === 0 && (
                    <div className="flex-1 flex items-center justify-center border-2 border-dashed border-white/40 rounded-lg p-4 bg-white/10">
                      <p className="text-sm text-gray-500 text-center font-medium">No leads in this stage</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="flex-1 glass-panel rounded-xl overflow-hidden flex flex-col">
           <div className="overflow-x-auto flex-1 hide-scrollbar">
            <table className="glass-table">
              <thead className="sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4">Lead Details</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">AI Score</th>
                  <th className="px-6 py-4">Assigned To</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/20">
                {mockLeads.map((lead) => (
                  <tr key={lead.id} className="glass-table-row">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900 drop-shadow-sm">{lead.name}</div>
                      <div className="text-xs text-gray-600 mt-0.5">{lead.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white/50 border border-white/60 text-gray-800 shadow-sm">
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium shadow-sm border
                        ${lead.status === 'New' ? 'bg-blue-100/80 text-blue-800 border-blue-200/50' : ''}
                        ${lead.status === 'Contacted' ? 'bg-amber-100/80 text-amber-800 border-amber-200/50' : ''}
                        ${lead.status === 'Scheduled' ? 'bg-purple-100/80 text-purple-800 border-purple-200/50' : ''}
                        ${lead.status === 'Converted' ? 'bg-green-100/80 text-green-800 border-green-200/50' : ''}
                        ${lead.status === 'Lost' ? 'bg-gray-100/80 text-gray-800 border-gray-200/50' : ''}
                      `}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-white/50 border border-white/60 rounded-full overflow-hidden shadow-inner">
                          <div 
                            className={`h-full rounded-full shadow-sm ${lead.aiScore >= 80 ? 'bg-green-500' : lead.aiScore >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                            style={{ width: `${lead.aiScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-gray-800">{lead.aiScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium">{lead.assignedTo || 'Unassigned'}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#e6396b] hover:text-[#d6285a] font-bold text-sm bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-lg transition-all shadow-sm">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
