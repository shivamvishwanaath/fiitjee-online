import React, { useState, useEffect } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { AdminNavbar } from './AdminNavbar';
import { useAdminAuth } from '../hooks/useAdminAuth';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { centre, user, logout } = useAdminAuth();
  
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('admin_sidebar_collapsed') === 'true';
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleCollapse = () => {
    setCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('admin_sidebar_collapsed', String(next));
      return next;
    });
  };

  return (
    <div className="h-screen w-screen bg-slate-100 text-slate-800 flex overflow-hidden font-sans">
      {/* Left Persistent Sidebar */}
      <AdminSidebar
        collapsed={collapsed}
        onToggleCollapse={handleToggleCollapse}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        centre={centre}
        actorEmail={user?.email || undefined}
        onLogout={logout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <AdminNavbar
          centre={centre}
          actorEmail={user?.email || undefined}
          onLogout={logout}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto bg-slate-50/70 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
            <footer className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>FIITJEE Multi-Centre Admissions &amp; Examination Portal</span>
              <span>
                Software:{' '}
                <a href="https://thescicoach.in" target="_blank" rel="noopener noreferrer" className="font-bold text-[#002147] hover:underline">
                  TheSCI Coach (thescicoach.in)
                </a>{' '}
                • Parent Company: <strong className="text-[#002147]">The SCI SolCielo Innovacion Pvt. Ltd.</strong> (
                <a href="https://thesci.co.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  thesci.co.in
                </a>{' '}
                |{' '}
                <a href="https://thesci.co" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  thesci.co
                </a>
                )
              </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

