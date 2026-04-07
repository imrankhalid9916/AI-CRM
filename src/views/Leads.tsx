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
          <div className="flex items-center bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('board')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'board' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Board
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              List
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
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
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'board' && (
        <div className="flex-1 flex gap-4 overflow-x-auto pb-4">
          {columns.map((status) => {
            const columnLeads = mockLeads.filter(l => l.status === status);
            return (
              <div key={status} className="flex-1 min-w-[280px] flex flex-col bg-gray-50/50 rounded-xl border border-gray-200">
                <div className="p-3 border-b border-gray-200 flex items-center justify-between bg-gray-50 rounded-t-xl">
                  <h3 className="font-semibold text-gray-900 text-sm">{status}</h3>
                  <span className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full">
                    {columnLeads.length}
                  </span>
                </div>
                <div className="p-3 flex-1 overflow-y-auto flex flex-col gap-3">
                  {columnLeads.map(lead => (
                    <div key={lead.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{lead.name}</h4>
                        <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mb-3">{lead.phone}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-medium bg-gray-100 text-gray-600 uppercase tracking-wider">
                          {lead.source}
                        </span>
                        <div className="flex items-center gap-1.5" title="AI Lead Score">
                          <BrainCircuit size={14} className={lead.aiScore >= 80 ? 'text-green-500' : lead.aiScore >= 50 ? 'text-amber-500' : 'text-red-500'} />
                          <span className="text-xs font-bold text-gray-700">{lead.aiScore}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {columnLeads.length === 0 && (
                    <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg p-4">
                      <p className="text-sm text-gray-400 text-center">No leads in this stage</p>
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
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
           <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-6 py-4">Lead Details</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">AI Score</th>
                  <th className="px-6 py-4">Assigned To</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{lead.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                        ${lead.status === 'New' ? 'bg-blue-100 text-blue-700' : ''}
                        ${lead.status === 'Contacted' ? 'bg-amber-100 text-amber-700' : ''}
                        ${lead.status === 'Scheduled' ? 'bg-purple-100 text-purple-700' : ''}
                        ${lead.status === 'Converted' ? 'bg-green-100 text-green-700' : ''}
                        ${lead.status === 'Lost' ? 'bg-gray-100 text-gray-700' : ''}
                      `}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${lead.aiScore >= 80 ? 'bg-green-500' : lead.aiScore >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} 
                            style={{ width: `${lead.aiScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-700">{lead.aiScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{lead.assignedTo || 'Unassigned'}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">View</button>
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
