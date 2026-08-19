import React, { useState, useEffect } from 'react';
import { LayoutTemplate, Edit3, Save, X, Image as ImageIcon, Eye, EyeOff, Plus, Trash2, AlertTriangle, Upload, Loader2 } from 'lucide-react';
import { WebsiteContent, getWebsiteContent, upsertWebsiteContent, deleteWebsiteContent } from '../../services/content';
import { supabase } from '../../lib/supabase';
import { Button } from '../../components/Button';

export function AdminWebsiteContent() {
  const [contents, setContents] = useState<WebsiteContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [editingContent, setEditingContent] = useState<Partial<WebsiteContent> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadMessage, setUploadMessage] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [saveMessage, setSaveMessage] = useState('');
  const [imageLoadError, setImageLoadError] = useState(false);

  // Pre-defined structural sections that should exist
  const defaultSections = [
    { page_name: 'home', section_key: 'home_hero', title: 'Premium Makhana', subtitle: 'The perfect healthy snack', content: 'Discover our wide range of premium quality Makhana.', button_text: 'Shop Now', button_url: '/products' },
    { page_name: 'home', section_key: 'home_about', title: 'About Crispy Crunch', content: 'We source the finest Makhana directly from farms.', button_text: 'Read More', button_url: '/about' },
    { page_name: 'home', section_key: 'home_categories', title: 'Choose Your Requirement', content: 'Select B2B or B2C.' },
    { page_name: 'home', section_key: 'home_grades', title: 'Our Makhana Grades', content: 'Different grades of makhana.' },
    { page_name: 'home', section_key: 'home_why_us', title: 'Why Choose Us?', content: 'Benefits of choosing our brand.' },
    { page_name: 'home', section_key: 'home_b2b_highlight', title: 'Looking for Makhana in Bulk?', subtitle: 'Minimum B2B order: 500 KG', button_text: 'Get Bulk Quote', button_url: '/b2b' },
    { page_name: 'home', section_key: 'home_b2c_highlight', title: 'Premium Makhana for Everyday Snacking', subtitle: 'Retail pack: 250g', button_text: 'Explore B2C Products', button_url: '/b2c' },
    { page_name: 'home', section_key: 'home_promise', title: 'Our Promise', content: 'Our commitment to quality.' },
    { page_name: 'home', section_key: 'home_cta', title: 'Looking for Premium Makhana?', content: 'Explore our B2B bulk supply or B2C retail options.', button_text: 'Explore B2B', button_url: '/b2b' },
    { page_name: 'about', section_key: 'about_hero', title: 'Our Story', content: 'Crispy Crunch started with a vision to provide quality snacking.' },
    { page_name: 'about', section_key: 'about_journey', title: 'Our Journey', content: 'How we started.' },
    { page_name: 'about', section_key: 'about_process', title: 'The Manufacturing Process', content: 'How makhana is made.' },
    { page_name: 'about', section_key: 'about_quality', title: 'Quality Assurance', content: 'Our QA steps.' },
    { page_name: 'about', section_key: 'about_approach', title: 'Our Approach to Quality', content: 'How we approach quality.' },
    { page_name: 'about', section_key: 'about_mission', title: 'Our Mission', content: 'To provide quality makhana with reliable service and consistency.' },
    { page_name: 'about', section_key: 'about_values', title: 'Our Values', content: 'What we believe in.' },
    { page_name: 'about', section_key: 'about_enterprise', title: 'By Jha Enterprise', content: 'Information about the parent company.' },
    { page_name: 'about', section_key: 'about_visuals', title: 'Visual Gallery', content: 'Images for the about page.' }
  ];

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getWebsiteContent();
      
      // Merge with defaults
      const merged = [...data];
      
      defaultSections.forEach(def => {
        if (!merged.some(m => m.section_key === def.section_key)) {
          merged.push({
            id: `new-${def.section_key}`,
            page_name: def.page_name,
            section_key: def.section_key,
            title: def.title || null,
            subtitle: def.subtitle || null,
            content: def.content || null,
            image_url: null,
            button_text: def.button_text || null,
            button_url: def.button_url || null,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          } as WebsiteContent);
        }
      });
      
      // Sort by page_name and section_key
      merged.sort((a, b) => {
        if (a.page_name !== b.page_name) return a.page_name.localeCompare(b.page_name);
        return a.section_key.localeCompare(b.section_key);
      });

      setContents(merged);
    } catch (err: any) {
      setError(err.message || 'Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (content: WebsiteContent) => {
    setEditingContent({ ...content });
    setOriginalImageUrl(content.image_url || null);
    setUploadStatus('idle');
    setSaveStatus('idle');
    setImageLoadError(false);
  };

  const handleAddNew = () => {
    setEditingContent({
      page_name: 'home',
      section_key: '',
      title: '',
      subtitle: '',
      content: '',
      image_url: '',
      button_text: '',
      button_url: '',
      is_active: true
    });
    setOriginalImageUrl(null);
    setUploadStatus('idle');
    setSaveStatus('idle');
    setImageLoadError(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this section? Public pages will fall back to default content if it's missing.")) {
      return;
    }

    try {
      setDeletingId(id);
      await deleteWebsiteContent(id);
      await fetchData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete section');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContent || !editingContent.section_key || !editingContent.page_name) return;
    
    setSaving(true);
    setSaveStatus('saving');
    setSaveMessage('Saving...');
    try {
      const payload = {
        page_name: editingContent.page_name,
        section_key: editingContent.section_key,
        title: editingContent.title,
        subtitle: editingContent.subtitle,
        content: editingContent.content,
        image_url: editingContent.image_url,
        button_text: editingContent.button_text,
        button_url: editingContent.button_url,
        is_active: editingContent.is_active !== undefined ? editingContent.is_active : true,
      };
      
      await upsertWebsiteContent(payload);
      
      await fetchData();
      setOriginalImageUrl(payload.image_url || null);
      setSaveStatus('success');
      setSaveMessage('Saved successfully');
      
      // Delay closing modal so the user can see the success message
      setTimeout(() => {
        setEditingContent(null);
        setSaveStatus('idle');
      }, 1500);
      
    } catch (err: any) {
      setSaveStatus('error');
      setSaveMessage(err.message || 'Failed to save content');
      alert(err.message || 'Failed to save content');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      if (!e.target.files || e.target.files.length === 0) {
        return;
      }
      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      setUploadingImage(true);
      setUploadStatus('uploading');
      setUploadMessage('Uploading...');
      setSaveStatus('idle'); // Clear any previous save states
      setImageLoadError(false);

      const { error: uploadError } = await supabase.storage
        .from('website-media')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('website-media')
        .getPublicUrl(filePath);

      if (editingContent) {
        setEditingContent({ ...editingContent, image_url: data.publicUrl });
      }
      setUploadStatus('success');
      setUploadMessage('Image uploaded successfully');
    } catch (error: any) {
      setUploadStatus('error');
      setUploadMessage('Image upload failed. Please try again.');
      alert(error.message || 'Error uploading image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleToggleActive = async (content: WebsiteContent) => {
    if (content.id.startsWith('new-')) {
        alert('Please edit and save this section first to toggle its visibility.');
        return;
    }
    try {
      await upsertWebsiteContent({
        page_name: content.page_name,
        section_key: content.section_key,
        is_active: !content.is_active
      });
      fetchData();
    } catch (err: any) {
      alert('Failed to toggle visibility');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const pages = Array.from(new Set(contents.map(c => c.page_name)));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Website Content</h2>
          <p className="text-sm text-text-muted">Manage editable sections on your public pages.</p>
        </div>
        <Button onClick={handleAddNew} className="gap-2">
          <Plus size={18} />
          Add Section
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-800 p-4 rounded-[var(--border-radius-sm)] border border-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Editing Modal */}
      {editingContent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[var(--border-radius-lg)] w-full max-w-3xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setEditingContent(null)}
              className="absolute top-4 right-4 text-text-muted hover:text-text-primary"
            >
              <X size={20} />
            </button>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Edit3 size={20} className="text-primary" />
              {editingContent.id ? `Edit Section: ${editingContent.section_key}` : 'Add New Section'}
            </h3>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Page Name <span className="text-red-500">*</span></label>
                  <select
                    required
                    value={editingContent.page_name || 'home'}
                    onChange={e => setEditingContent({...editingContent, page_name: e.target.value})}
                    disabled={!!editingContent.id && !editingContent.id.startsWith('new-')}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none bg-white disabled:bg-surface"
                  >
                    <option value="home">Home</option>
                    <option value="about">About</option>
                    {/* Allow typing a custom page name for new sections if needed, but select is safer */}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Section Key <span className="text-red-500">*</span></label>
                  <input
                    required
                    type="text"
                    value={editingContent.section_key || ''}
                    onChange={e => setEditingContent({...editingContent, section_key: e.target.value})}
                    disabled={!!editingContent.id && !editingContent.id.startsWith('new-')}
                    placeholder="e.g., home_hero"
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none disabled:bg-surface"
                  />
                  {!editingContent.id && <p className="text-xs text-text-muted mt-1">Must be unique (e.g. home_custom_section)</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Title / Heading</label>
                  <input
                    type="text"
                    value={editingContent.title || ''}
                    onChange={e => setEditingContent({...editingContent, title: e.target.value})}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={editingContent.subtitle || ''}
                    onChange={e => setEditingContent({...editingContent, subtitle: e.target.value})}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">Description / Content</label>
                <textarea
                  value={editingContent.content || ''}
                  onChange={e => setEditingContent({...editingContent, content: e.target.value})}
                  rows={4}
                  className="w-full p-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none resize-y"
                />
              </div>

              <div className="border border-border p-4 rounded-[var(--border-radius-md)] bg-surface/30 space-y-4">
                <h4 className="font-medium text-text-primary mb-2 flex items-center gap-2">
                  <ImageIcon size={18} /> Media Management
                </h4>

                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1">Current Image</label>
                  {originalImageUrl ? (
                    <div className="h-32 rounded-[var(--border-radius-md)] border border-border flex items-center justify-center bg-surface overflow-hidden relative">
                      <img src={originalImageUrl} alt="Current Preview" className="h-full object-cover" />
                    </div>
                  ) : (
                    <div className="h-20 rounded-[var(--border-radius-md)] border border-dashed border-border flex items-center justify-center bg-surface text-text-muted text-sm">
                      No image currently saved.
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">New Image URL / Upload</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={editingContent.image_url || ''}
                      onChange={e => {
                        setEditingContent({...editingContent, image_url: e.target.value});
                        setImageLoadError(false);
                        setUploadStatus('idle');
                      }}
                      placeholder="https://example.com/image.jpg"
                      className="flex-1 h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                    />
                    <label className={`flex items-center justify-center h-10 px-4 bg-white border border-border rounded-[var(--border-radius-sm)] cursor-pointer hover:bg-surface-hover text-sm font-medium transition-colors ${uploadingImage || saveStatus === 'saving' ? 'opacity-70 pointer-events-none' : ''}`}>
                      {uploadingImage ? <Loader2 size={18} className="animate-spin mr-2" /> : <Upload size={18} className="mr-2" />}
                      {uploadingImage ? 'Uploading...' : 'Upload'}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload} 
                        disabled={uploadingImage || saveStatus === 'saving'}
                        className="hidden" 
                      />
                    </label>
                  </div>
                  {uploadStatus === 'uploading' && <p className="text-sm text-blue-600 mt-1">Uploading...</p>}
                  {uploadStatus === 'success' && <p className="text-sm text-green-600 mt-1">{uploadMessage}</p>}
                  {uploadStatus === 'error' && <p className="text-sm text-red-600 mt-1">{uploadMessage}</p>}
                </div>

                {editingContent.image_url && editingContent.image_url !== originalImageUrl && (
                  <div className="mt-2 pt-2 border-t border-border/50">
                    <label className="block text-sm font-medium text-text-muted mb-1">
                      {uploadStatus === 'success' ? 'New Image Preview' : 'Image Preview'}
                    </label>
                    <div className="h-32 rounded-[var(--border-radius-md)] border-2 border-dashed border-primary/50 flex items-center justify-center bg-surface overflow-hidden relative">
                      {!imageLoadError ? (
                        <img 
                          src={editingContent.image_url} 
                          alt="New Preview" 
                          className="h-full object-cover" 
                          onError={() => setImageLoadError(true)} 
                          onLoad={() => setImageLoadError(false)}
                        />
                      ) : (
                        <span className="text-sm text-red-500 font-medium">Unable to preview this image.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Button Text</label>
                  <input
                    type="text"
                    value={editingContent.button_text || ''}
                    onChange={e => setEditingContent({...editingContent, button_text: e.target.value})}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">Button URL</label>
                  <input
                    type="text"
                    value={editingContent.button_url || ''}
                    onChange={e => setEditingContent({...editingContent, button_url: e.target.value})}
                    className="w-full h-10 px-3 rounded-[var(--border-radius-sm)] border border-border focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-2 pt-2 border-t border-border mt-4">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={editingContent.is_active !== false}
                  onChange={e => setEditingContent({...editingContent, is_active: e.target.checked})}
                  className="h-4 w-4 text-primary rounded border-border focus:ring-primary"
                />
                <label htmlFor="is_active" className="text-sm text-text-primary font-medium">
                  Section is visible to public
                </label>
              </div>

              <div className="flex justify-between items-center pt-4 mt-2">
                <div>
                  {saveStatus === 'success' && <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">{saveMessage}</span>}
                  {saveStatus === 'error' && <span className="text-sm font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full">{saveMessage}</span>}
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setEditingContent(null)}>Close</Button>
                  <Button type="submit" disabled={saveStatus === 'saving' || uploadingImage}>
                    {saveStatus === 'saving' ? 'Saving...' : (
                      <>
                        <Save size={18} className="mr-2" />
                        Save Section
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Content List */}
      {pages.map(page => (
        <div key={page} className="bg-white border border-border rounded-[var(--border-radius-lg)] overflow-hidden shadow-sm">
          <div className="bg-surface/50 p-4 border-b border-border flex items-center justify-between">
            <h3 className="text-lg font-bold capitalize flex items-center gap-2">
              <LayoutTemplate size={20} className="text-primary" />
              {page} Page Content
            </h3>
          </div>
          <div className="divide-y divide-border">
            {contents.filter(c => c.page_name === page).map(content => (
              <div key={content.id} className="p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between hover:bg-surface/30 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center flex-wrap gap-2 mb-1">
                    <span className="font-semibold text-text-primary">{content.title || content.section_key}</span>
                    {content.id.startsWith('new-') ? (
                      <span className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Unsaved Default</span>
                    ) : content.is_active ? (
                      <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold flex items-center gap-1">
                        <Eye size={10} /> Active
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold flex items-center gap-1">
                        <EyeOff size={10} /> Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-muted line-clamp-1">{content.content || content.subtitle || 'No content provided'}</p>
                  <p className="text-xs text-text-muted mt-1 font-mono break-all">{content.section_key}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleToggleActive(content)}
                    className={content.is_active ? 'text-red-600 hover:bg-red-50 hover:text-red-700' : 'text-green-600 hover:bg-green-50 hover:text-green-700'}
                  >
                    {content.is_active ? 'Hide' : 'Show'}
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => handleEdit(content)}>
                    <Edit3 size={16} className="mr-1" /> Edit
                  </Button>
                  {!content.id.startsWith('new-') && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleDelete(content.id)}
                      disabled={deletingId === content.id}
                      className="text-red-600 hover:bg-red-50 hover:border-red-200 ml-1 px-2"
                      title="Delete Section"
                    >
                      <Trash2 size={16} />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
