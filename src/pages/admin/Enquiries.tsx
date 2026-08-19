import React, { useState } from 'react';
import { Briefcase, ShoppingBag, MessageSquare } from 'lucide-react';
import { B2BTab, B2CTab, ContactTab } from './EnquiriesTabs';

export function AdminEnquiries() {
  const [activeTab, setActiveTab] = useState<'b2b' | 'b2c' | 'contact'>('b2b');

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-1">Enquiries</h2>
        <p className="text-sm text-text-muted">Manage B2B requests, B2C orders, and contact messages.</p>
      </div>
      
      <div className="flex border-b border-border mb-6">
        <button 
          onClick={() => setActiveTab('b2b')}
          className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'b2b' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-primary'}`}
        >
          <Briefcase size={16} /> B2B Enquiries
        </button>
        <button 
          onClick={() => setActiveTab('b2c')}
          className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'b2c' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-primary'}`}
        >
          <ShoppingBag size={16} /> B2C Enquiries
        </button>
        <button 
          onClick={() => setActiveTab('contact')}
          className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'contact' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-primary'}`}
        >
          <MessageSquare size={16} /> Contact Messages
        </button>
      </div>

      <div className="flex-1 bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm p-4 sm:p-6 overflow-hidden flex flex-col">
        {activeTab === 'b2b' && <B2BTab />}
        {activeTab === 'b2c' && <B2CTab />}
        {activeTab === 'contact' && <ContactTab />}
      </div>
    </div>
  );
}

// Sub-components will go here...
