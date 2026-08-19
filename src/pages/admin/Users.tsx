import React, { useState, useEffect, useMemo } from 'react';
import { getUsers, getUserLoginActivity, promoteUserToAdmin, demoteUserFromAdmin, UserProfile, LoginActivity } from '../../services/users';
import { Search, Shield, ShieldOff, User, Clock, ChevronRight, X, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/Button';
import { useAuth } from '../../contexts/AuthContext';

export function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [data, setData] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState<'all'|'user'|'admin'>('all');
  
  const [selected, setSelected] = useState<UserProfile | null>(null);
  const [activity, setActivity] = useState<LoginActivity[]>([]);
  const [loadingActivity, setLoadingActivity] = useState(false);
  const [activityError, setActivityError] = useState<string|null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setData(res);
      setError(null);
    } catch(err) {
      setError('Unable to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const loadActivity = async (userId: string) => {
    try {
      setLoadingActivity(true);
      setActivityError(null);
      const res = await getUserLoginActivity(userId);
      setActivity(res);
    } catch(err) {
      setActivityError('Unable to load login activity.');
    } finally {
      setLoadingActivity(false);
    }
  };

  useEffect(() => {
    if (selected) {
      loadActivity(selected.id);
    } else {
      setActivity([]);
    }
  }, [selected]);

  const handlePromote = async (user: UserProfile) => {
    if (!user.email) {
      alert("User email is required for promotion.");
      return;
    }
    if (confirm(`Are you sure you want to make ${user.full_name || user.email} an admin?`)) {
      try {
        await promoteUserToAdmin(user.id);
        alert('User promoted successfully.');
        fetchData();
        if (selected?.id === user.id) setSelected(null);
      } catch (err: any) {
        alert(err.message || 'Failed to promote user.');
      }
    }
  };

  const handleDemote = async (user: UserProfile) => {
    if (confirm(`Are you sure you want to remove admin access from ${user.full_name || user.email}?`)) {
      try {
        await demoteUserFromAdmin(user.id);
        alert('User demoted successfully.');
        fetchData();
        if (selected?.id === user.id) setSelected(null);
      } catch (err: any) {
        alert(err.message || 'Failed to demote user.');
      }
    }
  };

  const filtered = useMemo(() => {
    return data.filter(item => {
      const matchSearch = ((item.full_name || '') + (item.email || '') + (item.phone || '')).toLowerCase().includes(search.toLowerCase());
      const matchRole = filterRole === 'all' || item.role === filterRole;
      return matchSearch && matchRole;
    }).slice(0, 50);
  }, [data, search, filterRole]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-1">User Management</h2>
          <p className="text-sm text-text-muted">Manage user roles and view account activity.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" placeholder="Search name, email, phone..." 
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 h-10 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary"
          />
        </div>
        <select 
          value={filterRole} onChange={e => setFilterRole(e.target.value as any)}
          className="h-10 px-4 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary capitalize"
        >
          <option value="all">All Roles</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {error && <div className="p-4 mb-4 text-red-600 bg-red-50 rounded-[var(--border-radius-sm)] border border-red-200">{error}</div>}

      <div className="flex-1 overflow-auto border border-border rounded-[var(--border-radius-sm)] bg-white">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-surface sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Joined Date</th>
              <th className="px-4 py-3 font-medium">Last Login</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && data.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-muted">Loading users...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-muted">No users found.</td></tr>
            ) : (
              filtered.map(item => {
                const isCurrent = currentUser?.id === item.id;
                return (
                  <tr key={item.id} className="border-t border-border hover:bg-surface/50">
                    <td className="px-4 py-3 font-medium">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                          {item.full_name ? item.full_name.charAt(0).toUpperCase() : <User size={16} />}
                        </div>
                        {item.full_name || '-'}
                        {isCurrent && <span className="text-[10px] uppercase font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded">You</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-text-muted">{item.email || '-'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                        item.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-surface text-text-muted'
                      }`}>
                        {item.role === 'admin' ? <Shield size={12} className="mr-1" /> : <User size={12} className="mr-1" />}
                        {item.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-text-muted">{item.last_login_at ? new Date(item.last_login_at).toLocaleDateString() : 'Never'}</td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setSelected(item)} className="text-primary hover:underline font-medium">View</button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[var(--border-radius-lg)] w-full max-w-2xl p-6 relative max-h-[90vh] overflow-y-auto flex flex-col">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-text-muted hover:text-text-primary"><X size={20} /></button>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <User size={20} className="text-primary" />
              User Details
            </h3>
            
            <div className="space-y-6 text-sm flex-1">
              {/* Profile Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface/50 p-4 rounded-[var(--border-radius-md)] border border-border">
                <div><span className="text-text-muted block text-xs uppercase tracking-wider mb-1">Full Name</span><div className="font-medium">{selected.full_name || '-'}</div></div>
                <div><span className="text-text-muted block text-xs uppercase tracking-wider mb-1">Email</span><a href={`mailto:${selected.email}`} className="text-primary hover:underline">{selected.email || '-'}</a></div>
                <div><span className="text-text-muted block text-xs uppercase tracking-wider mb-1">Phone</span><a href={`tel:${selected.phone || ''}`} className="text-primary hover:underline">{selected.phone || '-'}</a></div>
                <div><span className="text-text-muted block text-xs uppercase tracking-wider mb-1">User ID</span><div className="font-mono text-xs text-text-muted truncate" title={selected.id}>{selected.id}</div></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-surface/50 p-4 rounded-[var(--border-radius-md)] border border-border">
                  <span className="text-text-muted block text-xs uppercase tracking-wider mb-1">Role</span>
                  <div className="font-medium flex items-center gap-2">
                    {selected.role === 'admin' ? <Shield size={16} className="text-purple-600" /> : <User size={16} className="text-text-muted" />}
                    <span className="capitalize">{selected.role}</span>
                  </div>
                </div>
                <div className="bg-surface/50 p-4 rounded-[var(--border-radius-md)] border border-border">
                  <span className="text-text-muted block text-xs uppercase tracking-wider mb-1">Joined Date</span>
                  <div className="font-medium flex items-center gap-2">
                    <Clock size={16} className="text-text-muted" />
                    {new Date(selected.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="bg-surface/50 p-4 rounded-[var(--border-radius-md)] border border-border">
                  <span className="text-text-muted block text-xs uppercase tracking-wider mb-1">Last Login</span>
                  <div className="font-medium">{selected.last_login_at ? new Date(selected.last_login_at).toLocaleString() : 'Never'}</div>
                </div>
              </div>

              {/* Login Activity */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2 border-b border-border pb-2">
                  <Clock size={16} />
                  Login Activity
                </h4>
                {loadingActivity ? (
                  <div className="text-center text-text-muted py-4">Loading login activity...</div>
                ) : activityError ? (
                  <div className="text-center text-red-600 py-4">{activityError}</div>
                ) : activity.length === 0 ? (
                  <div className="text-center text-text-muted py-4 bg-surface/30 rounded border border-border border-dashed">No login activity recorded.</div>
                ) : (
                  <div className="border border-border rounded-[var(--border-radius-sm)] overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-surface">
                        <tr>
                          <th className="px-3 py-2 font-medium">Date & Time</th>
                          <th className="px-3 py-2 font-medium">Method</th>
                          <th className="px-3 py-2 font-medium">Status</th>
                          <th className="px-3 py-2 font-medium">Agent</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activity.map(act => (
                          <tr key={act.id} className="border-t border-border">
                            <td className="px-3 py-2 text-text-muted">{new Date(act.created_at).toLocaleString()}</td>
                            <td className="px-3 py-2 capitalize">{act.login_method}</td>
                            <td className="px-3 py-2">
                              {act.success ? (
                                <span className="text-green-600 font-medium">Success</span>
                              ) : (
                                <span className="text-red-600 font-medium">Failed</span>
                              )}
                            </td>
                            <td className="px-3 py-2 text-text-muted truncate max-w-[150px]" title={act.user_agent || ''}>
                              {act.user_agent || '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex-1">
                {currentUser?.id === selected.id ? (
                  <div className="text-sm text-text-muted flex items-center gap-2">
                    <AlertTriangle size={16} className="text-yellow-600" />
                    <span>Current account (cannot change role)</span>
                  </div>
                ) : selected.role === 'admin' ? (
                  <Button onClick={() => handleDemote(selected)} variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
                    <ShieldOff size={16} className="mr-2" />
                    Remove Admin Access
                  </Button>
                ) : (
                  <Button onClick={() => handlePromote(selected)} variant="outline" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 border-purple-200">
                    <Shield size={16} className="mr-2" />
                    Promote to Admin
                  </Button>
                )}
              </div>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
