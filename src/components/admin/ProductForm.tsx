import React, { useState, useEffect } from 'react';
import { DbProduct, updateProduct, addProduct } from '../../services/products';
import { Button } from '../Button';
import { X, Plus } from 'lucide-react';

interface ProductFormProps {
  product?: DbProduct | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function ProductForm({ product, onClose, onSuccess }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gallery, setGallery] = useState<string[]>(product?.gallery || []);

  const [formData, setFormData] = useState({
    name: product?.name || '',
    grade: product?.grade || '',
    slug: product?.slug || '',
    short_description: product?.short_description || '',
    description: product?.description || '',
    main_image: product?.main_image || '',
    video_url: product?.video_url || '',
    b2b_price: product?.b2b_price?.toString() || '',
    b2c_price: product?.b2c_price?.toString() || '',
    b2c_pack_size: product?.b2c_pack_size || '250g',
    b2b_minimum_order: product?.b2b_minimum_order?.toString() || '500',
    sort_order: product?.sort_order?.toString() || '0',
    is_active: product ? product.is_active : true,
  });

  useEffect(() => {
    // Basic slug generation if empty
    if (!product && formData.name && !formData.slug) {
      setFormData(prev => ({
        ...prev,
        slug: formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
      }));
    }
  }, [formData.name, product, formData.slug]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    if (!formData.name) return 'Product Name is required';
    if (!formData.grade) return 'Grade is required';
    if (!formData.slug) return 'Slug is required';
    
    const b2bMin = parseInt(formData.b2b_minimum_order);
    if (isNaN(b2bMin) || b2bMin < 500) {
      return 'B2B Minimum Order must be at least 500 KG';
    }

    if (formData.b2b_price) {
      const p = parseFloat(formData.b2b_price);
      if (isNaN(p) || p < 0) return 'B2B Price cannot be negative';
    }

    if (formData.b2c_price) {
      const p = parseFloat(formData.b2c_price);
      if (isNaN(p) || p < 0) return 'B2C Price cannot be negative';
    }

    if (formData.main_image && !formData.main_image.startsWith('http')) {
      return 'Main Image must be a valid URL starting with http:// or https://';
    }

    if (formData.video_url && !formData.video_url.startsWith('http')) {
      return 'Video URL must be a valid URL starting with http:// or https://';
    }

    for (let i = 0; i < gallery.length; i++) {
      const url = gallery[i].trim();
      if (url && !url.startsWith('http')) {
        return `Gallery Image #${i + 1} must be a valid URL starting with http:// or https://`;
      }
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const filteredGallery = gallery.filter(url => url.trim() !== '');
      const uniqueGallery = Array.from(new Set(filteredGallery));

      const payload = {
        name: formData.name,
        grade: formData.grade,
        slug: formData.slug,
        short_description: formData.short_description,
        description: formData.description,
        main_image: formData.main_image || null,
        gallery: uniqueGallery,
        video_url: formData.video_url || null,
        b2b_price: formData.b2b_price ? parseFloat(formData.b2b_price) : null,
        b2c_price: formData.b2c_price ? parseFloat(formData.b2c_price) : null,
        b2c_pack_size: formData.b2c_pack_size,
        b2b_minimum_order: parseInt(formData.b2b_minimum_order),
        sort_order: parseInt(formData.sort_order) || 0,
        is_active: formData.is_active,
      };

      if (product) {
        await updateProduct(product.id, payload);
      } else {
        await addProduct(payload);
      }
      
      onSuccess();
    } catch (err: any) {
      console.error('Error saving product:', err);
      setError(err.message || 'Failed to save product. Slug must be unique.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
      <div className="bg-white rounded-[var(--border-radius-lg)] w-full max-w-2xl my-8 relative flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-border flex justify-between items-center sticky top-0 bg-white z-10 rounded-t-[var(--border-radius-lg)]">
          <h2 className="text-xl font-bold text-text-primary">
            {product ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-[var(--border-radius-sm)] border border-red-100 text-sm">
              {error}
            </div>
          )}

          <form id="product-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Grade *
                </label>
                <input
                  type="text"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  URL Slug *
                </label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow font-mono text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Sort Order
                </label>
                <input
                  type="number"
                  name="sort_order"
                  value={formData.sort_order}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Short Description
              </label>
              <textarea
                name="short_description"
                value={formData.short_description}
                onChange={handleChange}
                rows={2}
                className="w-full px-4 py-3 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-none"
              />
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="font-semibold text-text-primary">Pricing & Packaging</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    B2B Price (₹ per KG)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="b2b_price"
                    value={formData.b2b_price}
                    onChange={handleChange}
                    placeholder="Leave empty if not set"
                    className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    B2B Minimum Order (KG) *
                  </label>
                  <input
                    type="number"
                    name="b2b_minimum_order"
                    value={formData.b2b_minimum_order}
                    onChange={handleChange}
                    min="500"
                    className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    B2C Price (₹ per pack)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="b2c_price"
                    value={formData.b2c_price}
                    onChange={handleChange}
                    placeholder="Leave empty if not set"
                    className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    B2C Pack Size
                  </label>
                  <input
                    type="text"
                    name="b2c_pack_size"
                    value={formData.b2c_pack_size}
                    onChange={handleChange}
                    className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow bg-surface text-text-muted"
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="font-semibold text-text-primary">Media</h3>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Main Image URL
                </label>
                <input
                  type="url"
                  name="main_image"
                  value={formData.main_image}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow mb-2"
                />
                {formData.main_image && (
                  <div className="mt-2 w-32 h-32 rounded bg-surface border border-border overflow-hidden relative">
                    <img 
                      src={formData.main_image || undefined} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="%23ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-border mt-4">
                <h4 className="text-sm font-medium text-text-primary mb-3">Gallery Images</h4>
                
                <div className="space-y-3 mb-3">
                  {gallery.map((url, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="url"
                        value={url}
                        onChange={(e) => {
                          const newGallery = [...gallery];
                          newGallery[index] = e.target.value;
                          setGallery(newGallery);
                        }}
                        placeholder="https://..."
                        className="flex-1 h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newGallery = gallery.filter((_, i) => i !== index);
                          setGallery(newGallery);
                        }}
                        className="px-3 text-red-500 hover:bg-red-50 rounded border border-transparent hover:border-red-100 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                
                <button
                  type="button"
                  onClick={() => setGallery([...gallery, ''])}
                  className="text-sm font-medium text-primary hover:text-primary-hover flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Gallery Image
                </button>
              </div>

              <div className="pt-4 border-t border-border mt-4">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Video URL (Optional)
                </label>
                <input
                  type="url"
                  name="video_url"
                  value={formData.video_url}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full h-11 px-4 rounded-[var(--border-radius-sm)] border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                  className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                />
                <span className="font-medium text-text-primary">Product is Active</span>
              </label>
              <p className="text-sm text-text-muted mt-1 ml-8">
                Inactive products are hidden from the public catalog.
              </p>
            </div>
          </form>
        </div>

        <div className="px-6 py-4 border-t border-border bg-surface rounded-b-[var(--border-radius-lg)] flex justify-end gap-3 sticky bottom-0">
          <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" form="product-form" disabled={loading}>
            {loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
          </Button>
        </div>
      </div>
    </div>
  );
}
