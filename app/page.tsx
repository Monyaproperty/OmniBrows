'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  ListTodo, 
  Database, 
  Settings, 
  Bot,
  Menu
} from 'lucide-react';
import DashboardView from './components/DashboardView';
import BrowserView from './components/BrowserView';
import TasksView from './components/TasksView';
import MemoryView from './components/MemoryView';
import SettingsView from './components/SettingsView';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'browser': return <BrowserView />;
      case 'tasks': return <TasksView />;
      case 'memory': return <MemoryView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside className={` ${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          {isSidebarOpen && (
            <div className="flex items-center gap-2 font-bold text-lg text-blue-600">
              <Bot className="w-6 h-6" />
              <span>OmniAgent</span>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-md hover:bg-gray-100 text-gray-500"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavItem icon={<LayoutDashboard />} label="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isOpen={isSidebarOpen} />
          <NavItem icon={<Globe />} label="Browser & Live" isActive={activeTab === 'browser'} onClick={() => setActiveTab('browser')} isOpen={isSidebarOpen} />
          <NavItem icon={<ListTodo />} label="Tasks & Cron" isActive={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} isOpen={isSidebarOpen} />
          <NavItem icon={<Database />} label="Memory (QMD)" isActive={activeTab === 'memory'} onClick={() => setActiveTab('memory')} isOpen={isSidebarOpen} />
          <NavItem icon={<Settings />} label="Settings" isActive={activeTab === 'settings'} onClick={() => setActiveTab('settings')} isOpen={isSidebarOpen} />
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
              G4
            </div>
            {isSidebarOpen && (
              <div className="text-sm">
                <p className="font-medium">Gemma 4 (Active)</p>
                <p className="text-xs text-gray-500">Status: Online</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeTab !== 'browser' && (
          <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 shrink-0">
            <h1 className="text-xl font-semibold capitalize">{activeTab.replace('-', ' ')}</h1>
          </header>
        )}
        <div className={`flex-1 overflow-y-auto ${activeTab === 'browser' ? 'p-0' : 'p-6'}`}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick, isOpen }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void, isOpen: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
        isActive 
          ? 'bg-blue-50 text-blue-700 font-medium' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      } ${!isOpen && 'justify-center'}`}
      title={!isOpen ? label : undefined}
    >
      <div className={`${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
        {icon}
      </div>
      {isOpen && <span>{label}</span>}
    </button>
  );
}
