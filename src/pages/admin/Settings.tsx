import React, { useState, useEffect } from 'react';
import { getSiteSettings, updateSiteSettings, createSiteSettings, SiteSettings } from '../../services/siteSettings';
import { Save, Settings as SettingsIcon, Image as ImageIcon, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../../components/Button';

export function AdminSettings() {
  const [settings, setSettings] = useState<Partial<SiteSettings>>({
    brand_name: '',
    company_name: '',
    tagline: '',
    email: '',
    phone: '',
    whatsapp_number: '',
    address: '',
    logo_url: '',
    favicon_url: '',
    hero_image_url: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [existingId, setExistingId] = useState<string | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSiteSettings();
      if (data) {
        setSettings(data);
        setExistingId(data.id);
      }
    } catch (err: any) {
      setError('Unable to load site settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
    setSuccess(null); // Clear success message on edit
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings.brand_name || !settings.company_name) {
      setError('Brand Name and Company Name are required.');
      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      let savedData;
      if (existingId) {
        savedData = await updateSiteSettings(existingId, settings);
      } else {
        savedData = await createSiteSettings(settings);
        setExistingId(savedData.id);
      }
      
      setSettings(savedData);
      setSuccess('Settings updated successfully.');
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError('Unable to save settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-text-muted">
        Loading site settings...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-1 flex items-center gap-2">
            <SettingsIcon className="text-primary" size={24} />
            Site Settings
          </h2>
          <p className="text-sm text-text-muted">Manage your website's global information and branding.</p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-[var(--border-radius-sm)] border border-red-200 flex items-center gap-3">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-[var(--border-radius-sm)] border border-green-200 flex items-center gap-3">
          <CheckCircle size={20} />
          <p>{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Brand Information */}
        <div className="bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-border bg-surface/50">
            <h3 className="text-lg font-bold text-text-primary">Brand Information</h3>
            <p className="text-sm text-text-muted mt-1">Core details about your business.</p>
          </div>
          <div className="p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Brand Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="brand_name"
                  value={settings.brand_name || ''}
                  onChange={handleChange}
                  required
                  className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  placeholder="e.g. CRISPY CRUNCH"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="company_name"
                  value={settings.company_name || ''}
                  onChange={handleChange}
                  required
                  className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  placeholder="e.g. By Jha Enterprise"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Tagline</label>
              <input
                type="text"
                name="tagline"
                value={settings.tagline || ''}
                onChange={handleChange}
                className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                placeholder="e.g. Premium Makhana. Pure Crunch."
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-border bg-surface/50">
            <h3 className="text-lg font-bold text-text-primary">Contact Information</h3>
            <p className="text-sm text-text-muted mt-1">How customers can reach you.</p>
          </div>
          <div className="p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={settings.email || ''}
                  onChange={handleChange}
                  className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  placeholder="hello@crispycrunch.in"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={settings.phone || ''}
                  onChange={handleChange}
                  className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">WhatsApp Number</label>
                <input
                  type="text"
                  name="whatsapp_number"
                  value={settings.whatsapp_number || ''}
                  onChange={handleChange}
                  className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  placeholder="919876543210"
                />
                <p className="text-xs text-text-muted mt-1">Include country code without '+', e.g. 91 for India</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Physical Address</label>
              <textarea
                name="address"
                value={settings.address || ''}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none resize-none"
                placeholder="Indore, Madhya Pradesh, India"
              />
            </div>
          </div>
        </div>

        {/* Branding & Media URLs */}
        <div className="bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-border bg-surface/50">
            <h3 className="text-lg font-bold text-text-primary">Branding & Media URLs</h3>
            <p className="text-sm text-text-muted mt-1">Direct links to your logo and hero images.</p>
          </div>
          <div className="p-4 sm:p-6 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Logo URL */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Logo URL</label>
                  <input
                    type="url"
                    name="logo_url"
                    value={settings.logo_url || ''}
                    onChange={handleChange}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                    placeholder="https://example.com/logo.png"
                  />
                </div>
                <div className="h-32 rounded-[var(--border-radius-md)] border-2 border-dashed border-border flex items-center justify-center bg-surface overflow-hidden">
                  {settings.logo_url ? (
                    <img src={settings.logo_url || undefined} alt="Logo Preview" className="max-h-full max-w-full object-contain p-2" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  ) : (
                    <div className="text-text-muted flex flex-col items-center">
                      <ImageIcon size={24} className="mb-2 opacity-50" />
                      <span className="text-xs">No logo URL provided</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Favicon URL */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Favicon URL</label>
                  <input
                    type="url"
                    name="favicon_url"
                    value={settings.favicon_url || ''}
                    onChange={handleChange}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                    placeholder="https://example.com/favicon.ico"
                  />
                </div>
                <div className="h-32 rounded-[var(--border-radius-md)] border-2 border-dashed border-border flex items-center justify-center bg-surface overflow-hidden">
                  {settings.favicon_url ? (
                    <img src={settings.favicon_url || undefined} alt="Favicon Preview" className="h-12 w-12 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  ) : (
                    <div className="text-text-muted flex flex-col items-center">
                      <ImageIcon size={24} className="mb-2 opacity-50" />
                      <span className="text-xs">No favicon URL provided</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Hero Image URL */}
            <div className="space-y-3 pt-4 border-t border-border">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Hero Image URL</label>
                <input
                  type="url"
                  name="hero_image_url"
                  value={settings.hero_image_url || ''}
                  onChange={handleChange}
                  className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  placeholder="https://example.com/hero.jpg"
                />
              </div>
              <div className="h-48 rounded-[var(--border-radius-md)] border-2 border-dashed border-border flex items-center justify-center bg-surface overflow-hidden">
                {settings.hero_image_url ? (
                  <img src={settings.hero_image_url || undefined} alt="Hero Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                ) : (
                  <div className="text-text-muted flex flex-col items-center">
                    <ImageIcon size={32} className="mb-2 opacity-50" />
                    <span className="text-sm">No hero image URL provided</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        <div className="flex justify-end pt-4 sticky bottom-0 bg-surface pb-4 z-10 border-t border-border">
          <Button type="submit" disabled={saving || loading} className="w-full sm:w-auto px-8 shadow-sm">
            {saving ? 'Saving...' : (
              <>
                <Save size={18} className="mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
