import React, { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, ClipboardList, ListTodo, Map, CloudSun,
  ArrowLeftRight, AlertTriangle, Stethoscope, Heart, Wrench,
  AlertOctagon, Clock, Settings as SettingsIcon, LogOut, Menu, Power,
  ChevronLeft, ChevronRight,
  HelpCircle, Calendar, ClipboardCheck, Wifi, WifiOff, ShieldCheck
} from 'lucide-react';
import { UserPermissions } from '../../types';
import { useAuthStore } from '../../store/authStore';
import { useAppData } from '../../context/AppContext';

interface LayoutProps {
  fontScale?: number;
  setFontScale?: (scale: number) => void;
}

const NavItem = ({ to, icon: Icon, label, permission, isSidebarCollapsed, setIsMobileMenuOpen }: { 
  to: string, 
  icon: React.ElementType, 
  label: string, 
  permission: boolean,
  isSidebarCollapsed: boolean,
  setIsMobileMenuOpen: (open: boolean) => void
}) => {
  if (!permission) return null;
  return (
    <NavLink
      to={to}
      onClick={() => setIsMobileMenuOpen(false)}
      title={isSidebarCollapsed ? String(label) : ''}
      className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 transition-all duration-200 group relative w-full ${
        isActive
          ? 'bg-emerald-500/10 text-emerald-400 border-r-4 border-emerald-500'
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-r-4 border-transparent'
      } ${isSidebarCollapsed ? 'justify-center px-0 border-r-0' : ''}`}
    >
      {({ isActive }) => (
        <>
          <Icon size={20} className={`transition-colors shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
          {!isSidebarCollapsed && <span className="whitespace-nowrap overflow-hidden text-sm font-medium">{String(label)}</span>}
          {isSidebarCollapsed && isActive && <div className="absolute right-0 top-0 bottom-0 w-1 bg-emerald-500 rounded-l"></div>}
        </>
      )}
    </NavLink>
  );
};

const SectionHeader = ({ title, isSidebarCollapsed }: { title: string, isSidebarCollapsed: boolean }) => {
  if (isSidebarCollapsed) return <div className="h-4"></div>;
  return (
    <div className="px-6 pt-6 pb-2 text-left">
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest truncate">{String(title)}</p>
    </div>
  );
};

const Layout: React.FC<LayoutProps> = () => {
  const { profile: currentUser, signOut } = useAuthStore();
  const { activeShift, clockIn, clockOut, orgProfile } = useAppData();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogout = async () => {
    await signOut();
  }

  const isAdmin = currentUser?.role?.toUpperCase() === 'ADMIN';

  const p: UserPermissions = {
    dashboard: true, dailyLog: true, tasks: true, medical: isAdmin,
    movements: isAdmin, safety: isAdmin, maintenance: true, settings: isAdmin,
    flightRecords: true, feedingSchedule: isAdmin, attendance: true,
    holidayApprover: isAdmin,
    attendanceManager: isAdmin,
    reports: isAdmin, rounds: true,
    ...(currentUser?.permissions || {})
  };

  const sidebarContent = (
    <div className={`flex flex-col h-full bg-[#1c1c1e] text-slate-300 transition-all duration-300 ${isSidebarCollapsed ? 'w-20' : 'w-64'} no-print shadow-xl md:shadow-none`}>
      <div className={`h-14 flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between px-4'} border-b border-slate-800`}>
        {!isSidebarCollapsed && <span className="font-bold text-white tracking-tight">ZooGuard</span>}
        <img src={orgProfile?.logo_url || '/koa-logo.png'} alt="Logo" className="w-8 h-8 object-contain rounded-lg bg-white/10" referrerPolicy="no-referrer" />
      </div>
      <div className={`px-4 py-2 border-b border-slate-800/50 flex items-center gap-2 ${!isOnline ? 'bg-rose-900/20' : 'bg-emerald-900/10'}`}>
        {isOnline ? <Wifi size={14} className="text-emerald-500" /> : <WifiOff size={14} className="text-rose-500" />}
        {!isSidebarCollapsed && (
          <span className={`text-[9px] font-black uppercase tracking-widest ${!isOnline ? 'text-rose-500' : 'text-emerald-500/70'}`}>
            {isOnline ? 'Online - Local Mode' : 'Offline - Local Mode'}
          </span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto py-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <SectionHeader title="Main Menu" isSidebarCollapsed={isSidebarCollapsed} />
        <NavItem to="/" icon={LayoutDashboard} label="Dashboard" permission={p.dashboard} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/weather" icon={CloudSun} label="Weather" permission={true} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/daily-log" icon={ClipboardList} label="Daily Log" permission={p.dailyLog} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/tasks" icon={ListTodo} label="To-Do List" permission={p.tasks} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />

        <SectionHeader title="Animal Care" isSidebarCollapsed={isSidebarCollapsed} />
        <NavItem to="/medical" icon={Stethoscope} label="Medical Records" permission={p.medical} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/movements" icon={ArrowLeftRight} label="Movements" permission={p.movements} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/flight-records" icon={Map} label="Flight Records" permission={p.flightRecords} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/daily-rounds" icon={ClipboardCheck} label="Daily Rounds" permission={p.rounds} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />

        <SectionHeader title="Site & Safety" isSidebarCollapsed={isSidebarCollapsed} />
        <NavItem to="/maintenance" icon={Wrench} label="Site Maintenance" permission={p.maintenance} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/incidents" icon={AlertTriangle} label="Incident Reports" permission={p.safety} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/first-aid" icon={Heart} label="First Aid Log" permission={p.safety} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/safety-drills" icon={AlertOctagon} label="Safety Drills" permission={p.safety} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />

        <SectionHeader title="Staff" isSidebarCollapsed={isSidebarCollapsed} />
        <NavItem to="/timesheets" icon={Clock} label="Time Sheets" permission={p.attendance} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/holidays" icon={Calendar} label="Holiday Registry" permission={p.attendance} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />

        <SectionHeader title="Compliance" isSidebarCollapsed={isSidebarCollapsed} />
        <NavItem to="/compliance" icon={ShieldCheck} label="Zoo Licensing Act" permission={true} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/missing-records" icon={AlertTriangle} label="Missing Records" permission={true} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />

        <SectionHeader title="System" isSidebarCollapsed={isSidebarCollapsed} />
        <NavItem to="/settings" icon={SettingsIcon} label="Settings" permission={p.settings} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
        <NavItem to="/help" icon={HelpCircle} label="Help & Support" permission={true} isSidebarCollapsed={isSidebarCollapsed} setIsMobileMenuOpen={setIsMobileMenuOpen} />
      </div>
      <div className="p-4 border-t border-slate-800/50 bg-[#18181a]">
        {!isSidebarCollapsed ? (
          <>
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center font-black text-xs text-white border border-slate-600 shrink-0">
                {String(currentUser?.initials || '--')}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate text-left">{String(currentUser?.name || 'Unknown')}</p>
                <p className="text-[9px] font-black text-emerald-500 truncate uppercase tracking-widest text-left">{String(currentUser?.job_position || currentUser?.role || 'Guest')}</p>
              </div>
              <button onClick={handleLogout} className="text-slate-500 hover:text-red-400 transition-colors"><LogOut size={16}/></button>
            </div>
            {activeShift ? (
              <button onClick={() => clockOut()} className="w-full bg-amber-500/10 border border-amber-500/50 text-amber-500 rounded-lg py-2 text-xs font-bold flex items-center justify-center gap-2 hover:bg-amber-500/20 transition-all">
                <Power size={14}/> CLOCK OUT
              </button>
            ) : (
              <button onClick={() => clockIn(currentUser?.initials || '')} className="w-full bg-emerald-600 text-white rounded-lg py-2 text-xs font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-900/20">
                <Clock size={14}/> START SHIFT
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <button onClick={handleLogout} className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors" title="Logout">
              <LogOut size={16}/>
            </button>
            {activeShift ? (
              <button onClick={() => clockOut()} className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-500 flex items-center justify-center hover:bg-amber-500/30 transition-colors" title="Clock Out">
                <Power size={16}/>
              </button>
            ) : (
              <button onClick={() => clockIn(currentUser?.initials || '')} className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors" title="Clock In">
                <Clock size={16}/>
              </button>
            )}
          </div>
        )}
      </div>
      <button
        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        className="w-full h-8 bg-[#151516] flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-colors border-t border-slate-800"
      >
        {isSidebarCollapsed ? <ChevronRight size={14}/> : <ChevronLeft size={14}/>}
      </button>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#f3f4f6] overflow-hidden font-sans selection:bg-emerald-500/30 selection:text-emerald-900">
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/60 z-[70] md:hidden no-print" onClick={() => setIsMobileMenuOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-[80] transform transition-all duration-300 ease-in-out md:static ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} no-print`}>
        {sidebarContent}
      </aside>
      <main className="flex-1 flex flex-col min-w-0 relative overflow-x-hidden print:overflow-visible">
        <header className="md:hidden h-14 bg-[#1c1c1e] border-b border-slate-800 flex items-center justify-between px-4 z-50 no-print shadow-md">
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-slate-300 p-2 -ml-2 hover:bg-slate-800 rounded-lg transition-colors">
            <Menu size={24} />
          </button>
          <span className="text-sm font-bold text-white">ZooGuard</span>
          <div className="w-7 h-7 bg-slate-700 rounded-full flex items-center justify-center font-black text-[10px] text-white border border-slate-600">{String(currentUser?.initials || '--')}</div>
        </header>
        <div className="flex-1 overflow-y-auto bg-slate-200 print:bg-white print:overflow-visible safe-area-pb">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
