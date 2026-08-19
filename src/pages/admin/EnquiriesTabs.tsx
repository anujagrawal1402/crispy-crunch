import React, { useState, useEffect, useMemo } from 'react';
import { 
  getB2BEnquiries, updateB2BStatus, B2BEnquiry,
  getB2CEnquiries, updateB2CStatus, B2CEnquiry,
  getContactMessages, updateContactStatus, ContactMessage 
} from '../../services/enquiries';
import { Search, Mail, Phone, Clock, ChevronRight, X, Briefcase, ShoppingBag, MessageSquare } from 'lucide-react';
import { Button } from '../../components/Button';

// Utility for rendering status badges
function StatusBadge({ status, options }: { status: string, options: string[] }) {
  const colors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800',
    contacted: 'bg-yellow-100 text-yellow-800',
    quoted: 'bg-purple-100 text-purple-800',
    converted: 'bg-green-100 text-green-800',
    read: 'bg-yellow-100 text-yellow-800',
    replied: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800'
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-surface text-text-muted'} capitalize`}>
      {status}
    </span>
  );
}

// B2B TAB
export function B2BTab() {
  const [data, setData] = useState<B2BEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState<B2BEnquiry | null>(null);

  const statuses = ['all', 'new', 'contacted', 'quoted', 'converted', 'closed'];

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getB2BEnquiries();
      setData(res);
    } catch(err) {
      setError('Unable to load enquiries. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusChange = async (id: string, newStatus: any) => {
    try {
      await updateB2BStatus(id, newStatus);
      if (selected && selected.id === id) {
        setSelected({ ...selected, status: newStatus });
      }
      fetchData(); alert('Status updated successfully');
    } catch(err) {
      alert('Failed to update status');
    }
  };

  const filtered = useMemo(() => {
    return data.filter(item => {
      const matchSearch = (item.full_name + (item.company_name || '') + item.email + item.phone).toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || item.status === filterStatus;
      return matchSearch && matchStatus;
    }).slice(0, 50); // basic pagination/limit
  }, [data, search, filterStatus]);

  if (loading && data.length === 0) return <div className="p-4 text-center text-text-muted">Loading enquiries...</div>;
  if (error) return <div className="p-4 text-center text-red-600">{error}</div>;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" placeholder="Search name, company, email..." 
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 h-10 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary"
          />
        </div>
        <select 
          value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="h-10 px-4 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary capitalize"
        >
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="flex-1 overflow-auto border border-border rounded-[var(--border-radius-sm)]">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-surface sticky top-0">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-muted">No enquiries found.</td></tr>
            ) : (
              filtered.map(item => (
                <tr key={item.id} className="border-t border-border hover:bg-surface/50">
                  <td className="px-4 py-3">{new Date(item.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium">{item.full_name}</td>
                  <td className="px-4 py-3">{item.company_name || '-'}</td>
                  <td className="px-4 py-3">{item.products?.name || '-'} ({item.quantity_kg} KG)</td>
                  <td className="px-4 py-3"><StatusBadge status={item.status} options={statuses} /></td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setSelected(item)} className="text-primary hover:underline font-medium">View</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[var(--border-radius-lg)] w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-text-muted hover:text-text-primary"><X size={20} /></button>
            <h3 className="text-lg font-bold mb-4">B2B Enquiry Details</h3>
            
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-text-muted block">Name</span><div className="font-medium">{selected.full_name}</div></div>
                <div><span className="text-text-muted block">Company</span><div className="font-medium">{selected.company_name || '-'}</div></div>
                <div><span className="text-text-muted block">Email</span><a href={`mailto:${selected.email}`} className="text-primary hover:underline">{selected.email}</a></div>
                <div><span className="text-text-muted block">Phone</span><a href={`tel:${selected.phone}`} className="text-primary hover:underline">{selected.phone}</a></div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <span className="text-text-muted block mb-1">Product Interest</span>
                <div className="font-medium">{selected.products?.name || 'Unknown'} - {selected.quantity_kg} KG</div>
              </div>
              
              {selected.additional_requirements && (
                <div className="pt-4 border-t border-border">
                  <span className="text-text-muted block mb-1">Requirements</span>
                  <div className="bg-surface p-3 rounded">{selected.additional_requirements}</div>
                </div>
              )}

              <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                <div>
                  <span className="text-text-muted block mb-1">Created Date</span>
                  <div className="font-medium">{new Date(selected.created_at).toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-text-muted block mb-1">Updated Date</span>
                  <div className="font-medium">{new Date(selected.updated_at).toLocaleString()}</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-text-muted block mb-1">Current Status</span>
                  <StatusBadge status={selected.status} options={statuses} />
                </div>
                <div className="text-right">
                  <span className="text-text-muted block mb-1">Change Status</span>
                  <select 
                    value={selected.status}
                    onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                    className="h-8 px-2 rounded border border-border focus:border-primary text-sm capitalize"
                  >
                    {statuses.filter(s => s !== 'all').map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end gap-3">
              <Button onClick={() => setSelected(null)} variant="outline">Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// B2C TAB
export function B2CTab() {
  const [data, setData] = useState<B2CEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState<B2CEnquiry | null>(null);

  const statuses = ['all', 'new', 'contacted', 'converted', 'closed'];

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getB2CEnquiries();
      setData(res);
    } catch(err) {
      setError('Unable to load enquiries. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusChange = async (id: string, newStatus: any) => {
    try {
      await updateB2CStatus(id, newStatus);
      if (selected && selected.id === id) setSelected({ ...selected, status: newStatus });
      fetchData(); alert('Status updated successfully');
    } catch(err) {
      alert('Failed to update status');
    }
  };

  const filtered = useMemo(() => {
    return data.filter(item => {
      const matchSearch = (item.full_name + item.email + item.phone).toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || item.status === filterStatus;
      return matchSearch && matchStatus;
    }).slice(0, 50);
  }, [data, search, filterStatus]);

  if (loading && data.length === 0) return <div className="p-4 text-center text-text-muted">Loading enquiries...</div>;
  if (error) return <div className="p-4 text-center text-red-600">{error}</div>;

  return (
    <div className="flex flex-col h-full overflow-hidden">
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
          value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="h-10 px-4 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary capitalize"
        >
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="flex-1 overflow-auto border border-border rounded-[var(--border-radius-sm)]">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-surface sticky top-0">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Packs</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-muted">No enquiries found.</td></tr>
            ) : (
              filtered.map(item => (
                <tr key={item.id} className="border-t border-border hover:bg-surface/50">
                  <td className="px-4 py-3">{new Date(item.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium">{item.full_name}</td>
                  <td className="px-4 py-3">{item.products?.name || '-'}</td>
                  <td className="px-4 py-3">{item.quantity_packs}</td>
                  <td className="px-4 py-3"><StatusBadge status={item.status} options={statuses} /></td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setSelected(item)} className="text-primary hover:underline font-medium">View</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[var(--border-radius-lg)] w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-text-muted hover:text-text-primary"><X size={20} /></button>
            <h3 className="text-lg font-bold mb-4">B2C Enquiry Details</h3>
            
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-text-muted block">Name</span><div className="font-medium">{selected.full_name}</div></div>
                <div><span className="text-text-muted block">Packs</span><div className="font-medium">{selected.quantity_packs}</div></div>
                <div><span className="text-text-muted block">Email</span><a href={`mailto:${selected.email}`} className="text-primary hover:underline">{selected.email}</a></div>
                <div><span className="text-text-muted block">Phone</span><a href={`tel:${selected.phone}`} className="text-primary hover:underline">{selected.phone}</a></div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <span className="text-text-muted block mb-1">Product</span>
                <div className="font-medium">{selected.products?.name || 'Unknown'}</div>
              </div>
              
              {selected.message && (
                <div className="pt-4 border-t border-border">
                  <span className="text-text-muted block mb-1">Message</span>
                  <div className="bg-surface p-3 rounded whitespace-pre-wrap">{selected.message}</div>
                </div>
              )}

              <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                <div>
                  <span className="text-text-muted block mb-1">Created Date</span>
                  <div className="font-medium">{new Date(selected.created_at).toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-text-muted block mb-1">Updated Date</span>
                  <div className="font-medium">{new Date(selected.updated_at).toLocaleString()}</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-text-muted block mb-1">Current Status</span>
                  <StatusBadge status={selected.status} options={statuses} />
                </div>
                <div className="text-right">
                  <span className="text-text-muted block mb-1">Change Status</span>
                  <select 
                    value={selected.status}
                    onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                    className="h-8 px-2 rounded border border-border focus:border-primary text-sm capitalize"
                  >
                    {statuses.filter(s => s !== 'all').map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end gap-3">
              <Button onClick={() => setSelected(null)} variant="outline">Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// CONTACT TAB
export function ContactTab() {
  const [data, setData] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const statuses = ['all', 'new', 'read', 'replied', 'closed'];

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getContactMessages();
      setData(res);
    } catch(err) {
      setError('Unable to load messages. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusChange = async (id: string, newStatus: any) => {
    try {
      await updateContactStatus(id, newStatus);
      if (selected && selected.id === id) setSelected({ ...selected, status: newStatus });
      fetchData(); alert('Status updated successfully');
    } catch(err) {
      alert('Failed to update status');
    }
  };

  const filtered = useMemo(() => {
    return data.filter(item => {
      const matchSearch = (item.full_name + item.email + item.subject).toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || item.status === filterStatus;
      return matchSearch && matchStatus;
    }).slice(0, 50);
  }, [data, search, filterStatus]);

  if (loading && data.length === 0) return <div className="p-4 text-center text-text-muted">Loading messages...</div>;
  if (error) return <div className="p-4 text-center text-red-600">{error}</div>;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" placeholder="Search name, email, subject..." 
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 h-10 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary"
          />
        </div>
        <select 
          value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="h-10 px-4 rounded-[var(--border-radius-sm)] border border-border focus:outline-none focus:border-primary capitalize"
        >
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="flex-1 overflow-auto border border-border rounded-[var(--border-radius-sm)]">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-surface sticky top-0">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Subject</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-text-muted">No messages found.</td></tr>
            ) : (
              filtered.map(item => (
                <tr key={item.id} className="border-t border-border hover:bg-surface/50">
                  <td className="px-4 py-3">{new Date(item.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium">{item.full_name}</td>
                  <td className="px-4 py-3 truncate max-w-[200px]">{item.subject}</td>
                  <td className="px-4 py-3"><StatusBadge status={item.status} options={statuses} /></td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setSelected(item)} className="text-primary hover:underline font-medium">View</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[var(--border-radius-lg)] w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-text-muted hover:text-text-primary"><X size={20} /></button>
            <h3 className="text-lg font-bold mb-4">Contact Message</h3>
            
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-text-muted block">Name</span><div className="font-medium">{selected.full_name}</div></div>
                <div><span className="text-text-muted block">Phone</span><a href={`tel:${selected.phone || ''}`} className="text-primary hover:underline">{selected.phone || '-'}</a></div>
                <div className="col-span-2"><span className="text-text-muted block">Email</span><a href={`mailto:${selected.email}`} className="text-primary hover:underline">{selected.email}</a></div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <span className="text-text-muted block mb-1">Subject</span>
                <div className="font-medium">{selected.subject}</div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <span className="text-text-muted block mb-1">Message</span>
                <div className="bg-surface p-3 rounded whitespace-pre-wrap">{selected.message}</div>
              </div>

              <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                <div>
                  <span className="text-text-muted block mb-1">Created Date</span>
                  <div className="font-medium">{new Date(selected.created_at).toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-text-muted block mb-1">Updated Date</span>
                  <div className="font-medium">{new Date(selected.updated_at).toLocaleString()}</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-text-muted block mb-1">Current Status</span>
                  <StatusBadge status={selected.status} options={statuses} />
                </div>
                <div className="text-right">
                  <span className="text-text-muted block mb-1">Change Status</span>
                  <select 
                    value={selected.status}
                    onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                    className="h-8 px-2 rounded border border-border focus:border-primary text-sm capitalize"
                  >
                    {statuses.filter(s => s !== 'all').map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end gap-3">
              <Button onClick={() => setSelected(null)} variant="outline">Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
