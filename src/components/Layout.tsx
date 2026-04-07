import React, { useState } from 'react';
import { 
  Search, Menu, Plus, Star, Clock, List, Target, LayoutDashboard, 
  FileText, Folder, Settings, MessageCircle, Command, Activity,
  ChevronDown, ChevronUp, Users, Calendar, PhoneCall, BrainCircuit, UserCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  setCurrentView: (view: string) => void;
}

export function Layout({ children, currentView, setCurrentView }: LayoutProps) {
  const [reportsOpen, setReportsOpen] = useState(true);
  const [sharedOpen, setSharedOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 font-sans text-gray-900 overflow-hidden selection:bg-pink-100 selection:text-pink-900 relative">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-pink-200/40 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/40 blur-[100px] pointer-events-none"></div>
      
      {/* Thin Icon Sidebar */}
      <aside className="w-16 flex flex-col items-center py-6 gap-6 shrink-0 border-r border-white/40 bg-white/30 backdrop-blur-md z-10">
        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
          M
        </div>
        
        <nav className="flex-1 flex flex-col gap-4 w-full items-center">
          <button onClick={() => setCurrentView('ai-insights')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${currentView === 'ai-insights' ? 'bg-[#e6396b] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}>
            <BrainCircuit size={20} />
          </button>
          <button onClick={() => setCurrentView('dashboard')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${currentView === 'dashboard' ? 'bg-[#e6396b] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}>
            <LayoutDashboard size={20} />
          </button>
          <button onClick={() => setCurrentView('leads')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${currentView === 'leads' ? 'bg-[#e6396b] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}>
            <Users size={20} />
          </button>
          <button onClick={() => setCurrentView('callcenter')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${currentView === 'callcenter' ? 'bg-[#e6396b] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}>
            <PhoneCall size={20} />
          </button>
          <button onClick={() => setCurrentView('appointments')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${currentView === 'appointments' ? 'bg-[#e6396b] text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}>
            <Calendar size={20} />
          </button>
        </nav>

        <div className="flex flex-col gap-4 mt-auto w-full items-center">
          <button className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
            <MessageCircle size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#e6396b] rounded-full border-2 border-[#f5f5f5]"></span>
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </aside>

      {/* Secondary Sidebar */}
      <aside className="w-60 flex flex-col py-6 px-4 shrink-0 overflow-y-auto hide-scrollbar bg-white/30 backdrop-blur-md border-r border-white/40 z-10">
        <div className="flex items-center gap-2 mb-8 px-2 cursor-pointer">
          <span className="font-bold text-sm">MHBS Polyclinic</span>
          <ChevronDown size={14} className="text-gray-500" />
        </div>

        <nav className="flex flex-col gap-1 text-sm font-medium text-gray-600">
          <button onClick={() => setCurrentView('ai-insights')} className={`flex items-center gap-3 px-2 py-1.5 hover:text-gray-900 transition-colors text-left ${currentView === 'ai-insights' ? 'text-gray-900 font-semibold' : ''}`}>
            <Star size={16} className={currentView === 'ai-insights' ? 'text-[#e6396b]' : 'text-gray-400'} /> AI Alerts
          </button>
          <button onClick={() => setCurrentView('patients')} className={`flex items-center gap-3 px-2 py-1.5 hover:text-gray-900 transition-colors text-left ${currentView === 'patients' ? 'text-gray-900 font-semibold' : ''}`}>
            <UserCircle size={16} className={currentView === 'patients' ? 'text-[#e6396b]' : 'text-gray-400'} /> Patients
          </button>
          <button onClick={() => setCurrentView('leads')} className={`flex items-center gap-3 px-2 py-1.5 hover:text-gray-900 transition-colors text-left mt-2 ${currentView === 'leads' ? 'text-[#e6396b] font-semibold' : ''}`}>
            Leads Pipeline
          </button>
          <button onClick={() => setCurrentView('callcenter')} className={`flex items-center gap-3 px-2 py-1.5 hover:text-gray-900 transition-colors text-left ${currentView === 'callcenter' ? 'text-[#e6396b] font-semibold' : ''}`}>
            Call Center
          </button>
          <button onClick={() => setCurrentView('appointments')} className={`flex items-center gap-3 px-2 py-1.5 hover:text-gray-900 transition-colors text-left ${currentView === 'appointments' ? 'text-[#e6396b] font-semibold' : ''}`}>
            Appointments
          </button>
          <button onClick={() => setCurrentView('dashboard')} className={`flex items-center justify-between px-2 py-1.5 transition-colors text-left ${currentView === 'dashboard' ? 'text-gray-900 font-semibold' : 'hover:text-gray-900'}`}>
            Dashboard
            <Plus size={14} className="text-gray-400" />
          </button>

          {/* Branches */}
          <div className="mt-4">
            <button 
              onClick={() => setSharedOpen(!sharedOpen)}
              className="flex items-center justify-between w-full px-2 py-1.5 hover:text-gray-900 transition-colors text-left"
            >
              Polyclinic Branches
              {sharedOpen ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {sharedOpen && (
              <div className="flex flex-col gap-1 mt-1 pl-4 border-l border-gray-200 ml-3">
                <button className="px-2 py-1.5 text-gray-500 hover:text-gray-900 text-left text-xs">Dubai Branch</button>
                <button className="flex items-center justify-between px-2 py-1.5 text-gray-500 hover:text-gray-900 text-left text-xs">
                  Abu Dhabi Branch
                  <span className="bg-[#e6396b] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">2</span>
                </button>
                <button className="px-2 py-1.5 text-gray-500 hover:text-gray-900 text-left text-xs">Sharjah Branch</button>
                <button className="px-2 py-1.5 text-gray-500 hover:text-gray-900 text-left text-xs">Al Ain Branch</button>
              </div>
            )}
          </div>

          {/* Operations */}
          <div className="mt-4">
            <button className="flex items-center justify-between w-full px-2 py-1.5 hover:text-gray-900 transition-colors text-left">
              Operations
              <Plus size={14} className="text-gray-400" />
            </button>
            <div className="flex flex-col gap-1 mt-1 pl-4 border-l border-gray-200 ml-3">
              <button 
                onClick={() => setReportsOpen(!reportsOpen)}
                className="flex items-center justify-between w-full px-2 py-1.5 text-gray-500 hover:text-gray-900 text-left text-xs"
              >
                Marketing
                {reportsOpen ? <ChevronUp size={12} className="text-gray-400" /> : <ChevronDown size={12} className="text-gray-400" />}
              </button>
              {reportsOpen && (
                <div className="flex flex-col gap-1 pl-3">
                  <button className="px-2 py-1 text-gray-500 hover:text-gray-900 text-left text-xs">TikTok Campaigns</button>
                  <button className="px-2 py-1 text-gray-500 hover:text-gray-900 text-left text-xs">Instagram Leads</button>
                  <button className="px-2 py-1 text-gray-500 hover:text-gray-900 text-left text-xs">Snapchat Ads</button>
                </div>
              )}
              
              <button className="flex items-center justify-between w-full px-2 py-1.5 text-gray-500 hover:text-gray-900 text-left text-xs mt-2">
                Automations
                <ChevronUp size={12} className="text-gray-400" />
              </button>
              <div className="flex flex-col gap-1 pl-3">
                <button className="px-2 py-1 text-gray-500 hover:text-gray-900 text-left text-xs">Lead Follow-ups</button>
                <button className="px-2 py-1 text-gray-500 hover:text-gray-900 text-left text-xs">Patient Reminders</button>
                <button className="px-2 py-1 text-[#e6396b] font-medium text-left text-xs">Inactive (30-45 days)</button>
                <button className="flex items-center justify-between px-2 py-1 text-gray-500 hover:text-gray-900 text-left text-xs">
                  Billing / Invoices
                  <span className="bg-[#e6396b] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">7</span>
                </button>
              </div>
            </div>
          </div>

          <button className="flex items-center gap-2 px-2 py-1.5 text-gray-500 hover:text-gray-900 transition-colors text-left mt-4 text-xs">
            <Folder size={14} /> Manage folders
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-[calc(100vh-1rem)] my-2 mr-2 glass-panel rounded-[2rem] overflow-hidden z-10 relative">
        {/* Top Navigation Bar */}
        <header className="h-16 flex items-center justify-between px-8 shrink-0 border-b border-white/40 bg-white/20 backdrop-blur-md">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Try searching &quot;insights&quot;" 
              className="w-full pl-10 pr-4 py-2 glass-input rounded-full text-sm"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-white/50 bg-white/40 text-gray-600 hover:bg-white/60 backdrop-blur-sm transition-all shadow-sm">
              <Menu size={18} />
            </button>
            <button className="w-10 h-10 rounded-full overflow-hidden border border-white/50 shadow-sm">
              <img src="https://picsum.photos/seed/user1/100/100" alt="User" className="w-full h-full object-cover" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#e6396b] text-white shadow-md hover:bg-[#d6285a] hover:shadow-lg transition-all hover:-translate-y-0.5">
              <Plus size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 hide-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}

