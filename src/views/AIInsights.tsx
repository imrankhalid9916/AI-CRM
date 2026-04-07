import React from 'react';
import { BrainCircuit, TrendingUp, Users, Target, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const conversionData = [
  { name: 'Mon', rate: 12 },
  { name: 'Tue', rate: 15 },
  { name: 'Wed', rate: 18 },
  { name: 'Thu', rate: 14 },
  { name: 'Fri', rate: 22 },
  { name: 'Sat', rate: 25 },
  { name: 'Sun', rate: 20 },
];

const sourceData = [
  { name: 'Instagram', leads: 45 },
  { name: 'TikTok', leads: 65 },
  { name: 'Snapchat', leads: 30 },
  { name: 'Website', leads: 20 },
];

export function AIInsights() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <BrainCircuit className="text-blue-600" />
            AI Insights & Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1">AI-powered analysis of your marketing and operational performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* AI Recommendation Cards */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Target size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Marketing Optimization</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            TikTok campaigns are currently yielding the highest quality leads (Avg Score: 85). Consider reallocating 15% of Snapchat budget to TikTok for the weekend.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
            Apply Recommendation <Zap size={14} />
          </button>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <Users size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Patient Retention</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            Identified 42 patients at risk of churn (inactive &gt; 45 days). An automated SMS campaign offering a free consultation could recover ~15% of them.
          </p>
          <button className="text-sm font-medium text-green-600 hover:text-green-800 flex items-center gap-1">
            Create Campaign <Zap size={14} />
          </button>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl border border-purple-100 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <TrendingUp size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Sales Forecasting</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            Based on current lead velocity and historical conversion rates, expect a 12% increase in scheduled appointments next week. Ensure adequate staffing.
          </p>
          <button className="text-sm font-medium text-purple-600 hover:text-purple-800 flex items-center gap-1">
            View Staffing Needs <Zap size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Trend Chart */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Conversion Rate Trend (%)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#E5E7EB', strokeWidth: 2 }}
                />
                <Line type="monotone" dataKey="rate" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Sources Chart */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Leads by Source</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#374151', fontSize: 13, fontWeight: 500 }} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="leads" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
