import React, { useState } from 'react';
import { 
  Plus, MoreHorizontal, ChevronDown, Download, Share, Star, 
  ArrowUpRight, ArrowDownRight, Filter, BarChart2, PieChart, List
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Cell
} from 'recharts';

const barData = [
  { name: 'Dribbble', value: 45, color: '#e6396b' },
  { name: 'Behance', value: 30, color: '#3b82f6' },
  { name: 'Google', value: 15, color: '#10b981' },
  { name: 'Instagram', value: 25, color: '#f59e0b' },
];

const lineData = [
  { name: 'W1', value: 4000 },
  { name: 'W2', value: 3000 },
  { name: 'W3', value: 5000 },
  { name: 'W4', value: 4500 },
  { name: 'W5', value: 6000 },
  { name: 'W6', value: 5500 },
  { name: 'W7', value: 7000 },
  { name: 'W8', value: 6500 },
  { name: 'W9', value: 8000 },
  { name: 'W10', value: 7500 },
  { name: 'W11', value: 9000 },
];

const monthlyData = [
  { name: 'Sep', value: 6901 },
  { name: 'Oct', value: 11035 },
  { name: 'Nov', value: 9288 },
];

export function Dashboard() {
  const [timeframe, setTimeframe] = useState('Sep 1 - Nov 30, 2023');

  return (
    <div className="flex flex-col h-full space-y-6">
      
      {/* Top Avatars & Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
            <Plus size={16} />
          </button>
          <div className="flex items-center gap-2 bg-gray-50/50 border border-gray-100 rounded-full px-1 py-1">
            <div className="flex items-center gap-2 px-2 py-1 hover:bg-white rounded-full cursor-pointer transition-colors">
              <img src="https://picsum.photos/seed/armin/32/32" alt="Armin A." className="w-6 h-6 rounded-full" />
              <span className="text-xs font-medium">Armin A.</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1 hover:bg-white rounded-full cursor-pointer transition-colors">
              <img src="https://picsum.photos/seed/eren/32/32" alt="Eren Y." className="w-6 h-6 rounded-full" />
              <span className="text-xs font-medium">Eren Y.</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1 bg-white shadow-sm rounded-full cursor-pointer transition-colors">
              <img src="https://picsum.photos/seed/mikasa/32/32" alt="Mikasa A." className="w-6 h-6 rounded-full" />
              <span className="text-xs font-medium">Mikasa A.</span>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs ml-2">
            C
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
            <Filter size={14} />
          </button>
          <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
            <Download size={14} />
          </button>
          <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">
            <Share size={14} />
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-300">New report</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-5 bg-black rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5"></div>
            </div>
            <span className="text-sm font-medium text-gray-700">Timeframe</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
            {timeframe} <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Hero Metrics & Cards */}
      <div className="flex flex-wrap lg:flex-nowrap gap-4 items-end">
        <div className="flex-1 min-w-[300px]">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Revenue</h2>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-gray-900">$528,976<span className="text-gray-400">.82</span></span>
            <span className="flex items-center gap-1 text-xs font-bold text-[#e6396b] bg-pink-50 px-2 py-1 rounded-full">
              <ArrowUpRight size={12} /> 7.9%
            </span>
            <span className="text-xs font-bold text-white bg-[#e6396b] px-2 py-1 rounded-full">
              $27,335.09
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">vs prev. $501,641.73 Jun 1 - Aug 31, 2023 <ChevronDown size={12} className="inline" /></p>
        </div>

        <div className="flex gap-3 flex-wrap lg:flex-nowrap">
          {/* Top Sales Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 min-w-[140px] shadow-sm">
            <p className="text-xs text-gray-500 mb-1">Top sales</p>
            <p className="text-xl font-bold text-gray-900 mb-3">72</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <img src="https://picsum.photos/seed/mikasa/24/24" alt="Mikasa" className="w-5 h-5 rounded-full" />
                <span className="text-xs font-medium">Mikasa</span>
              </div>
              <ChevronDown size={14} className="text-gray-400 -rotate-90" />
            </div>
          </div>

          {/* Best Deal Card */}
          <div className="bg-black text-white rounded-2xl p-4 min-w-[140px] shadow-sm relative overflow-hidden">
            <Star size={14} className="absolute top-4 right-4 text-gray-400" />
            <p className="text-xs text-gray-400 mb-1">Best deal</p>
            <p className="text-xl font-bold mb-3">$42,300</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-300">Rolf Inc.</span>
              <div className="w-5 h-5 bg-white text-black rounded-full flex items-center justify-center">
                <ChevronDown size={12} className="-rotate-90" />
              </div>
            </div>
          </div>

          {/* Small Metric Cards */}
          <div className="flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-3 flex flex-col items-center justify-center min-w-[90px] shadow-sm">
              <p className="text-[10px] text-gray-500 mb-1">Deals</p>
              <p className="text-sm font-bold text-gray-900">256</p>
              <p className="text-[10px] text-gray-400 flex items-center gap-0.5 mt-1"><ArrowDownRight size={10} /> 5</p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-white border border-[#e6396b] rounded-2xl p-3 flex flex-col items-center justify-center min-w-[90px] shadow-sm bg-pink-50/30">
              <p className="text-[10px] text-[#e6396b] mb-1">Value</p>
              <p className="text-sm font-bold text-[#e6396b]">528k</p>
              <p className="text-[10px] text-[#e6396b] flex items-center gap-0.5 mt-1"><ArrowUpRight size={10} /> 7.9%</p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-white border border-gray-200 rounded-2xl p-3 flex flex-col items-center justify-center min-w-[90px] shadow-sm">
              <p className="text-[10px] text-gray-500 mb-1">Win rate</p>
              <p className="text-sm font-bold text-gray-900">44%</p>
              <p className="text-[10px] text-gray-400 flex items-center gap-0.5 mt-1"><ArrowUpRight size={10} /> 1.2%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar Section */}
      <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-full p-1.5 shadow-sm">
        <div className="flex-1 flex items-center gap-2 px-3">
          <img src="https://picsum.photos/seed/armin/24/24" alt="Armin" className="w-6 h-6 rounded-full" />
          <span className="text-sm font-bold">$209,633</span>
          <span className="text-xs text-gray-400 ml-auto">39.63%</span>
        </div>
        <div className="w-px h-6 bg-gray-200"></div>
        <div className="flex-1 flex items-center gap-2 px-3">
          <img src="https://picsum.photos/seed/mikasa/24/24" alt="Mikasa" className="w-6 h-6 rounded-full" />
          <span className="text-sm font-bold">$156,841</span>
          <span className="text-xs text-gray-400 ml-auto">29.65%</span>
        </div>
        <div className="w-px h-6 bg-gray-200"></div>
        <div className="flex-1 flex items-center gap-2 px-3">
          <img src="https://picsum.photos/seed/eren/24/24" alt="Eren" className="w-6 h-6 rounded-full" />
          <span className="text-sm font-bold">$117,115</span>
          <span className="text-xs text-gray-400 ml-auto">22.14%</span>
        </div>
        <div className="w-px h-6 bg-gray-200"></div>
        <div className="flex-1 flex items-center gap-2 px-3">
          <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">C</div>
          <span className="text-sm font-bold">$45,386</span>
          <span className="text-xs text-gray-400 ml-auto">8.58%</span>
        </div>
        <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium ml-2">
          Details
        </button>
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left List */}
        <div className="bg-gray-50/50 border border-gray-100 rounded-3xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <button className="flex items-center gap-1 text-gray-500 text-sm hover:text-gray-900">
              <List size={16} /> <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-1 text-gray-500 text-sm hover:text-gray-900 border border-gray-200 px-3 py-1 rounded-full bg-white">
              Filters <Filter size={12} />
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center text-[#e6396b]">
                  <PieChart size={16} />
                </div>
                <span className="text-sm font-medium">Dribbble</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold">$227,459</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">43%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                  <PieChart size={16} />
                </div>
                <span className="text-sm font-medium">Instagram</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold">$142,823</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">27%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                  <PieChart size={16} />
                </div>
                <span className="text-sm font-medium">Behance</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold">$89,935</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">11%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                  <PieChart size={16} />
                </div>
                <span className="text-sm font-medium">Google</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold">$37,028</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">7%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Chart */}
        <div className="bg-gray-50/50 border border-gray-100 rounded-3xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <button className="flex items-center gap-1 text-gray-500 text-sm hover:text-gray-900">
              <BarChart2 size={16} /> <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-1 text-gray-500 text-sm hover:text-gray-900 border border-gray-200 px-3 py-1 rounded-full bg-white">
              Filters <Filter size={12} />
            </button>
          </div>
          
          <div className="flex-1 flex items-end justify-between px-4 pb-4 gap-2">
            {barData.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2 w-full">
                <div className="w-full bg-white rounded-t-xl border border-gray-200 relative overflow-hidden flex flex-col justify-end items-center pb-2" style={{ height: `${item.value * 3}px` }}>
                  <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center shadow-sm mb-2">
                    <PieChart size={12} color={item.color} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto">
            <p className="text-sm font-medium text-gray-900">Deals amount</p>
            <p className="text-xs text-gray-500 flex items-center gap-1">by referrer category <ChevronDown size={12} /></p>
          </div>
        </div>

        {/* Right List */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col gap-4">
          <table className="w-full text-left text-xs">
            <thead className="text-gray-400 font-medium">
              <tr>
                <th className="pb-3 font-normal">Sales</th>
                <th className="pb-3 font-normal">Revenue</th>
                <th className="pb-3 font-normal">Leads</th>
                <th className="pb-3 font-normal">KPI</th>
                <th className="pb-3 font-normal">W/L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr>
                <td className="py-3 flex items-center gap-2">
                  <img src="https://picsum.photos/seed/armin/24/24" alt="Armin" className="w-6 h-6 rounded-full" />
                  <span className="font-medium">Armin A.</span>
                </td>
                <td className="py-3 font-bold">$209,633</td>
                <td className="py-3"><span className="bg-black text-white px-2 py-0.5 rounded-full">41</span> 118</td>
                <td className="py-3">0.84</td>
                <td className="py-3">31% <span className="bg-black text-white px-2 py-0.5 rounded-full">12</span> 29</td>
              </tr>
              <tr className="bg-blue-50/30 rounded-xl">
                <td className="py-3 flex items-center gap-2 rounded-l-xl pl-2">
                  <img src="https://picsum.photos/seed/mikasa/24/24" alt="Mikasa" className="w-6 h-6 rounded-full border-2 border-blue-500" />
                  <span className="font-medium">Mikasa A.</span>
                </td>
                <td className="py-3 font-bold">$156,841</td>
                <td className="py-3"><span className="bg-black text-white px-2 py-0.5 rounded-full">54</span> 103</td>
                <td className="py-3">0.89</td>
                <td className="py-3 rounded-r-xl">39% <span className="bg-black text-white px-2 py-0.5 rounded-full">21</span> 33 <ArrowUpRight size={14} className="inline text-[#e6396b] bg-pink-100 rounded-full p-0.5 ml-1" /></td>
              </tr>
            </tbody>
          </table>
          
          <div className="flex gap-2 mt-2">
            <span className="text-xs font-medium bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full flex items-center gap-1">
              Top sales 🔥
            </span>
            <span className="text-xs font-medium bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full flex items-center gap-1">
              Sales streak 🔥
            </span>
            <span className="text-xs font-medium bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full flex items-center gap-1">
              Top review 👍
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Bottom Left Chart */}
        <div className="bg-gray-50/50 border border-gray-100 rounded-3xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-[#e6396b]">
                <PieChart size={16} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Platform value</p>
                <p className="text-sm font-bold flex items-center gap-1">Dribbble <ChevronDown size={12} /></p>
              </div>
            </div>
            <div className="flex bg-white border border-gray-200 rounded-full p-1">
              <button className="px-4 py-1 text-xs font-medium bg-black text-white rounded-full">Revenue</button>
              <button className="px-4 py-1 text-xs font-medium text-gray-500 hover:text-gray-900">Leads</button>
              <button className="px-4 py-1 text-xs font-medium text-gray-500 hover:text-gray-900">W/L</button>
            </div>
          </div>

          <div className="flex-1 flex gap-4">
            <div className="w-1/3 bg-[#e6396b] rounded-2xl p-4 text-white flex flex-col justify-center">
              <p className="text-xs text-white/80 mb-1">Revenue</p>
              <p className="text-xl font-bold mb-4">$18,552</p>
              <p className="text-xs text-white/80 mb-1">Leads</p>
              <p className="text-sm font-bold mb-4">373 <span className="text-white/60 font-normal">97/276</span></p>
              <p className="text-xs text-white/80 mb-1">Win/lose</p>
              <p className="text-sm font-bold">16% <span className="text-white/60 font-normal">51/318</span></p>
              <div className="mt-auto -rotate-90 origin-left text-xs font-medium tracking-widest uppercase opacity-50 whitespace-nowrap translate-y-10 translate-x-2">
                Average monthly
              </div>
            </div>
            
            <div className="flex-1 flex items-end justify-between px-2 pb-2 gap-4">
              {monthlyData.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-2 w-full">
                  <div className="relative w-full flex justify-center">
                     <span className="absolute -top-6 text-[10px] font-bold text-white bg-[#e6396b] px-1.5 py-0.5 rounded-md z-10">
                        ${item.value.toLocaleString()}
                     </span>
                  </div>
                  <div className="w-full bg-gray-200/50 rounded-t-md relative overflow-hidden flex flex-col justify-end" style={{ height: `${item.value / 100}px` }}>
                    {/* Striped pattern for bars */}
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, #000 5px, #000 10px)' }}></div>
                  </div>
                  <div className="flex gap-1 mt-1">
                    <img src="https://picsum.photos/seed/armin/16/16" alt="A" className="w-4 h-4 rounded-full" />
                    <img src="https://picsum.photos/seed/mikasa/16/16" alt="M" className="w-4 h-4 rounded-full" />
                  </div>
                  <span className="text-xs text-gray-500">{item.name}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col justify-between text-[10px] text-gray-400 py-6">
              <span>$14,500</span>
              <span>$11,000</span>
              <span>$7,500</span>
              <span>$4,000</span>
            </div>
          </div>
        </div>

        {/* Bottom Right Chart */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4">Work with platforms</h3>
              <div className="flex gap-4">
                <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-3 min-w-[120px]">
                  <div className="flex items-center gap-2 mb-2">
                    <PieChart size={14} className="text-[#e6396b]" />
                    <span className="text-xs font-medium">Dribbble</span>
                  </div>
                  <p className="text-xl font-bold">45.3% <span className="text-sm text-gray-400 font-normal">$71,048</span></p>
                </div>
                <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-3 min-w-[120px] relative overflow-hidden">
                  <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, #000 5px, #000 10px)' }}></div>
                  <div className="flex items-center gap-2 mb-2">
                    <PieChart size={14} className="text-orange-500" />
                    <span className="text-xs font-medium">Instagram</span>
                  </div>
                  <p className="text-sm font-bold">28.1% <span className="text-xs text-gray-400 font-normal">$44,072</span></p>
                  <div className="flex items-center gap-1 mt-2 text-xs font-medium">
                    <span className="w-3 h-3 rounded-sm border border-gray-300 flex items-center justify-center"><ChevronDown size={10} /></span> Other
                  </div>
                </div>
                <div className="bg-pink-50/50 border border-pink-100 rounded-xl p-3 min-w-[120px]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <PieChart size={14} className="text-blue-500" />
                      <span className="text-xs font-medium">Google</span>
                    </div>
                    <span className="text-[10px] bg-[#e6396b] text-white px-1.5 py-0.5 rounded-full flex items-center gap-0.5"><ArrowUpRight size={10} /> 3</span>
                  </div>
                  <p className="text-sm font-bold">14.1% <span className="text-xs text-gray-400 font-normal">$22,114</span></p>
                  <p className="text-xs font-bold mt-2 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-black"></span> 5.4% <span className="text-gray-400 font-normal">$8,469</span></p>
                </div>
              </div>
            </div>
            <div className="bg-[#e6396b] text-white text-xs font-bold px-2 py-1 rounded-md">
              $156,841
            </div>
          </div>

          <div className="flex-1 mt-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-gray-900">Sales dynamic</h4>
              <ArrowUpRight size={14} className="text-gray-400" />
            </div>
            <div className="h-32 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} dy={10} />
                  <Line type="monotone" dataKey="value" stroke="#e6396b" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#e6396b' }} />
                </LineChart>
              </ResponsiveContainer>
              {/* Custom dots for specific points */}
              <div className="absolute bottom-6 left-1/3 w-4 h-4 bg-blue-500 rounded-sm border-2 border-white shadow-sm"></div>
              <div className="absolute bottom-8 right-1/3 w-4 h-4 bg-[#e6396b] rounded-full border-2 border-white shadow-sm flex items-center justify-center text-[8px] text-white font-bold">C</div>
              <div className="absolute bottom-4 right-12 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <img src="https://picsum.photos/seed/eren/24/24" alt="Eren" className="w-6 h-6 rounded-full" />
              <span className="text-sm font-medium">Eren Y.</span>
            </div>
            <span className="text-sm font-bold">$117,115</span>
            <div className="flex items-center gap-2 text-sm">
              <span className="bg-black text-white px-2 py-0.5 rounded-full text-xs">22</span> 84
            </div>
            <span className="text-sm">0.79</span>
            <div className="flex items-center gap-2 text-sm">
              32% <span className="bg-black text-white px-2 py-0.5 rounded-full text-xs">7</span> 15
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}

