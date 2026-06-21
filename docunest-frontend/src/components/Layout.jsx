import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Dashboard from './Dashboard';
import Documents from './Documents';
import SettingsPage from '../pages/Settings';
import { BookOpen, LayoutDashboard, FileText, Settings as SettingsIcon, LogOut, Menu, X, Loader } from 'lucide-react';
const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
];
export default function Layout() {
    const { user, logout, isLoading } = useAuth();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const renderTab = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard />;
            case 'documents': return <Documents />;
            case 'settings': return <SettingsPage />;
        }
    };
    return (<div className="min-h-screen bg-slate-900 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (<div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}/>)}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-950 border-r border-white/10 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500/20 rounded-lg flex items-center justify-center border border-emerald-500/30">
              <BookOpen className="w-5 h-5 text-emerald-400"/>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight">DocuNest</h1>
              <p className="text-xs text-slate-500">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (<button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === item.id
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'}`}>
              <item.icon className="w-4 h-4"/>
              {item.label}
            </button>))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <div className="px-3 py-2 mb-2">
            <p className="text-sm text-white truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
          <button onClick={logout} disabled={isLoading} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition border border-transparent disabled:cursor-not-allowed disabled:opacity-60">
            <LogOut className="w-4 h-4"/>
            {isLoading ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center justify-between px-4 lg:px-6 py-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition">
              <Menu className="w-5 h-5"/>
            </button>
            <div className="hidden lg:block"/>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 hidden sm:block">{user?.name}</span>
              <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                <span className="text-xs font-medium text-emerald-400">{user?.name?.charAt(0)}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="relative flex-1 p-4 lg:p-6 overflow-y-auto">
          {renderTab()}
          {isLoading && (<div className="absolute inset-0 z-50 bg-slate-950/80 flex items-center justify-center rounded-3xl">
              <div className="flex items-center gap-3 rounded-full bg-slate-900/95 px-4 py-3 border border-white/10 shadow-lg">
                <Loader className="w-5 h-5 animate-spin text-emerald-400"/>
                <span className="text-sm text-white">Signing out...</span>
              </div>
            </div>)}
        </main>
      </div>

      {/* Mobile close button */}
      {sidebarOpen && (<button onClick={() => setSidebarOpen(false)} className="fixed top-3 right-3 z-50 lg:hidden p-2 bg-slate-800 text-white rounded-lg border border-white/10">
          <X className="w-5 h-5"/>
        </button>)}
    </div>);
}
