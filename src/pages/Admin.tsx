import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  DollarSign, 
  Users, 
  MessageSquare, 
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { AdminProducts } from './admin/Products';
import { AdminEnquiries } from './admin/Enquiries';
import { AdminUsers } from './admin/Users';
import { AdminSettings } from './admin/Settings';
import { AdminPricing } from './admin/Pricing';
import { AdminOverview } from './admin/Overview';
import { AdminWebsiteContent } from './admin/WebsiteContent';
import { LayoutTemplate } from 'lucide-react';

export default function Admin() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModule, setActiveModule] = useState('Overview');

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const navItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Products', icon: Package },
    { name: 'Pricing', icon: DollarSign },
    { name: 'Enquiries', icon: MessageSquare },
    { name: 'Users', icon: Users },
    { name: 'Website Content', icon: LayoutTemplate },
    { name: 'Site Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeModule) {
      case 'Products':
        return <AdminProducts />;
      case 'Pricing':
        return <AdminPricing />;
      case 'Enquiries':
        return <AdminEnquiries />;
      case 'Users':
        return <AdminUsers />;
      case 'Website Content':
        return <AdminWebsiteContent />;
      case 'Site Settings':
        return <AdminSettings />;
      case 'Overview':
        return <AdminOverview />;
      default:
        return (
          <div className="bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm p-12 text-center text-text-muted flex flex-col items-center justify-center min-h-[400px]">
            <h3 className="text-xl font-bold text-text-primary mb-3">{activeModule}</h3>
            <p className="text-sm">This module is under construction.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-border flex items-center justify-between p-4 sticky top-0 z-20">
        <Link to="/" className="font-bold text-lg text-primary tracking-tight">CRISPY CRUNCH</Link>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-text-muted hover:text-primary">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-border transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 hidden md:block border-b border-border">
            <Link to="/" className="font-bold text-xl text-primary tracking-tight block">CRISPY CRUNCH</Link>
            <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-semibold">Admin Panel</div>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveModule(item.name);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--border-radius-sm)] text-sm font-medium transition-colors ${
                  activeModule === item.name 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-text-muted hover:bg-surface hover:text-text-primary'
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border bg-surface/50">
            <div className="text-sm truncate mb-3 text-text-primary font-medium px-2">
              {user?.email}
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-text-muted hover:text-text-primary hover:bg-white rounded-[var(--border-radius-sm)] transition-colors border border-transparent hover:border-border shadow-sm hover:shadow"
            >
              <LogOut size={18} />
              Log out
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden flex flex-col">
        <header className="bg-white border-b border-border px-8 py-5 hidden md:flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-text-primary">Admin Dashboard</h1>
        </header>

        <main className="flex-1 p-6 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
