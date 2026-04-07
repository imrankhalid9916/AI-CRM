import React from 'react';
import { Download, FileText, TrendingUp, Users, Calendar, Activity, Filter, Search, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { cn } from '../lib/utils';

const revenueData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 59000 },
  { name: 'Jun', revenue: 68000 },
  { name: 'Jul', revenue: 75000 },
];

const departmentData = [
  { name: 'Dermatology', value: 400 },
  { name: 'Dental', value: 300 },
  { name: 'General Practice', value: 300 },
  { name: 'Pediatrics', value: 200 },
];

const COLORS = ['#00D4FF', '#00E5A0', '#F5A623', '#A855F7'];

const recentReports = [
  { id: 1, name: 'Q2 Financial Summary', type: 'Financial', date: 'Jul 01, 2026', size: '2.4 MB' },
  { id: 2, name: 'June Marketing Performance', type: 'Marketing', date: 'Jul 02, 2026', size: '1.8 MB' },
  { id: 3, name: 'Patient Satisfaction Survey', type: 'Operations', date: 'Jun 28, 2026', size: '3.1 MB' },
  { id: 4, name: 'Call Center SLA Report', type: 'Operations', date: 'Jun 25, 2026', size: '1.2 MB' },
];

export function Reports() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white tracking-tight">Reports & Analytics</h1>
          <p className="text-sm text-gray-400 mt-1">Comprehensive overview of clinic performance and financials.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium hover:bg-purple-500/20 transition-all shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <Download size={16} />
            Export Data
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-glow/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-cyan-glow/10 text-cyan-glow rounded-lg border border-cyan-glow/20">
              <TrendingUp size={20} />
            </div>
            <div className="flex items-center gap-1 text-emerald-glow text-xs font-bold bg-emerald-glow/10 px-2 py-1 rounded-full border border-emerald-glow/20">
              +14.5%
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">Total Revenue (YTD)</p>
          <h3 className="text-3xl font-mono font-bold text-white neon-text-cyan">$408,000</h3>
        </div>

        <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-glow/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-glow/10 text-emerald-glow rounded-lg border border-emerald-glow/20">
              <Users size={20} />
            </div>
            <div className="flex items-center gap-1 text-emerald-glow text-xs font-bold bg-emerald-glow/10 px-2 py-1 rounded-full border border-emerald-glow/20">
              +8.2%
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">New Patients</p>
          <h3 className="text-3xl font-mono font-bold text-white neon-text-emerald">1,245</h3>
        </div>

        <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
              <Calendar size={20} />
            </div>
            <div className="flex items-center gap-1 text-emerald-glow text-xs font-bold bg-emerald-glow/10 px-2 py-1 rounded-full border border-emerald-glow/20">
              +12.4%
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">Total Appointments</p>
          <h3 className="text-3xl font-mono font-bold text-white" style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.5)' }}>4,820</h3>
        </div>

        <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold-glow/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-gold-glow/10 text-gold-glow rounded-lg border border-gold-glow/20">
              <Activity size={20} />
            </div>
            <div className="flex items-center gap-1 text-emerald-glow text-xs font-bold bg-emerald-glow/10 px-2 py-1 rounded-full border border-emerald-glow/20">
              +2.1%
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium mb-1">Patient Satisfaction</p>
          <h3 className="text-3xl font-mono font-bold text-white neon-text-gold">4.8/5.0</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Chart */}
        <div className="glass-panel rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-bold text-white">Revenue Trend</h3>
            <select className="bg-navy-800/50 border border-white/10 text-gray-300 text-xs rounded-lg px-2 py-1 outline-none">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dx={-10} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#162032', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#00D4FF" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Appointments by Department */}
        <div className="glass-panel rounded-2xl p-6">
          <h3 className="text-lg font-heading font-bold text-white mb-6">Appointments by Dept</h3>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#162032', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
              <span className="text-2xl font-mono font-bold text-white">1.2k</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider">Total</span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {departmentData.map((dept, i) => (
              <div key={dept.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                  <span className="text-gray-300">{dept.name}</span>
                </div>
                <span className="font-mono text-white">{dept.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Reports Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between bg-navy-800/40 backdrop-blur-sm">
          <h2 className="text-lg font-heading font-bold text-white">Recent Reports</h2>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
              <input 
                type="text" 
                placeholder="Search reports..." 
                className="pl-9 pr-4 py-1.5 glass-input rounded-lg text-xs w-48"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 glass-input rounded-lg text-xs font-medium hover:bg-navy-900/80 transition-all">
              <Filter size={14} className="text-gray-400" />
              Filter
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="glass-table">
            <thead>
              <tr>
                <th className="px-6 py-4">Report Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Date Generated</th>
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentReports.map((report) => (
                <tr key={report.id} className="glass-table-row group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-cyan-glow transition-colors">
                        <FileText size={16} />
                      </div>
                      <span className="font-medium text-white">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border",
                      report.type === 'Financial' ? "bg-emerald-glow/10 text-emerald-glow border-emerald-glow/20" :
                      report.type === 'Marketing' ? "bg-cyan-glow/10 text-cyan-glow border-cyan-glow/20" :
                      "bg-purple-500/10 text-purple-400 border-purple-500/20"
                    )}>
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300 font-mono text-sm">{report.date}</td>
                  <td className="px-6 py-4 text-gray-400 font-mono text-sm">{report.size}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 bg-white/5 hover:bg-cyan-glow/20 rounded text-gray-400 hover:text-cyan-glow transition-colors" title="Download">
                        <Download size={14} />
                      </button>
                      <button className="text-xs font-bold uppercase tracking-wider text-cyan-glow hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg flex items-center gap-1">
                        View <ChevronRight size={14} />
                      </button>
                    </div>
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
