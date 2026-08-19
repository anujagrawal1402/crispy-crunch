import React, { useState, useEffect } from 'react';
import { Package, Briefcase, ShoppingBag, MessageSquare, Users, LayoutDashboard, RefreshCw, AlertCircle } from 'lucide-react';
import { getDashboardStats, DashboardStats } from '../../services/dashboard';
import { Button } from '../../components/Button';

export function AdminOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDashboardStats();
      setStats(data);
    } catch (err: any) {
      console.error('Failed to load dashboard stats:', err);
      setError('Unable to load overview statistics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    { name: 'Total Products', value: stats?.products.total ?? '-', icon: Package, sub: `${stats?.products.active ?? '-'} Active` },
    { name: 'B2B Enquiries', value: stats?.enquiries.b2b ?? '-', icon: Briefcase, sub: 'Total Received' },
    { name: 'B2C Enquiries', value: stats?.enquiries.b2c ?? '-', icon: ShoppingBag, sub: 'Total Received' },
    { name: 'Contact Messages', value: stats?.enquiries.contact ?? '-', icon: MessageSquare, sub: 'Total Received' },
    { name: 'Registered Users', value: stats?.users.total ?? '-', icon: Users, sub: `${stats?.users.admin ?? '-'} Admins` },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary md:hidden">Overview</h2>
        <div className="hidden md:block" /> {/* Spacer */}
        <Button onClick={fetchStats} disabled={loading} variant="outline" className="flex items-center gap-2">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh Stats
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-[var(--border-radius-md)] flex items-start mb-6">
          <AlertCircle className="w-5 h-5 mr-3 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        {statCards.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-[var(--border-radius-lg)] border border-border shadow-sm flex flex-col relative overflow-hidden">
            {loading && !stats && (
               <div className="absolute inset-0 bg-surface/50 animate-pulse z-10" />
            )}
            <div className="flex items-center justify-between mb-4 relative z-20">
              <div className="text-sm font-medium text-text-muted">{stat.name}</div>
              <div className="p-2 bg-primary/10 rounded-[var(--border-radius-md)] text-primary">
                <stat.icon size={20} />
              </div>
            </div>
            <div className="text-3xl font-bold text-text-primary relative z-20">{stat.value}</div>
            <div className="text-xs text-text-muted mt-2 relative z-20">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm p-12 text-center text-text-muted">
        <div className="max-w-md mx-auto">
          <LayoutDashboard size={48} className="mx-auto text-border mb-6" />
          <h3 className="text-xl font-bold text-text-primary mb-3">Welcome to the Control Panel</h3>
          <p className="text-sm leading-relaxed">
            Select a module from the sidebar to manage your application. You can view and manage products, set pricing, respond to enquiries, and configure site settings.
          </p>
        </div>
      </div>
    </>
  );
}
