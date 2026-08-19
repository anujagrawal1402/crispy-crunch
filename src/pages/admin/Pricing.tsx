import React, { useState, useEffect } from 'react';
import { getProducts, updateProduct, DbProduct } from '../../services/products';
import { Button } from '../../components/Button';
import { Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export function AdminPricing() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (err: any) {
      console.error('Failed to fetch products:', err);
      setError('Could not load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-[var(--border-radius-lg)] flex items-center justify-center">
        <AlertCircle className="w-6 h-6 mr-2" />
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Pricing Management</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <PricingCard key={product.id} product={product} onSaved={fetchProducts} />
        ))}
      </div>
    </div>
  );
}

function PricingCard({ product, onSaved }: { product: DbProduct, onSaved: () => void }) {
  const [b2bPrice, setB2bPrice] = useState<string>(product.b2b_price !== null ? product.b2b_price.toString() : '');
  const [b2cPrice, setB2cPrice] = useState<string>(product.b2c_price !== null ? product.b2c_price.toString() : '');
  
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    setError(null);
    setSuccess(false);

    let parsedB2b: number | null = null;
    let parsedB2c: number | null = null;

    if (b2bPrice.trim() !== '') {
      parsedB2b = parseFloat(b2bPrice);
      if (isNaN(parsedB2b) || parsedB2b < 0) {
        setError('B2B Price must be a valid non-negative number.');
        return;
      }
    }

    if (b2cPrice.trim() !== '') {
      parsedB2c = parseFloat(b2cPrice);
      if (isNaN(parsedB2c) || parsedB2c < 0) {
        setError('B2C Price must be a valid non-negative number.');
        return;
      }
    }

    setSaving(true);
    try {
      await updateProduct(product.id, {
        b2b_price: parsedB2b,
        b2c_price: parsedB2c
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      onSaved();
    } catch (err: any) {
      console.error('Failed to save price:', err);
      setError(err.message || 'Failed to save prices.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-border rounded-[var(--border-radius-lg)] p-6 shadow-sm flex flex-col">
      <div className="mb-4 pb-4 border-b border-border">
        <h3 className="text-lg font-bold text-text-primary">{product.grade}</h3>
        <p className="text-sm text-text-muted">{product.name}</p>
      </div>

      <div className="space-y-4 mb-6 flex-1">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            B2B Price (per {product.b2b_minimum_order || '500'} KG)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">₹</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={b2bPrice}
              onChange={(e) => setB2bPrice(e.target.value)}
              className="w-full pl-8 pr-4 py-2 bg-surface border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              placeholder="Not Set"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            B2C Price (per {product.b2c_pack_size || '250g'})
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">₹</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={b2cPrice}
              onChange={(e) => setB2cPrice(e.target.value)}
              className="w-full pl-8 pr-4 py-2 bg-surface border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              placeholder="Not Set"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded flex items-center">
          <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 text-sm text-green-600 bg-green-50 p-2 rounded flex items-center">
          <CheckCircle2 className="w-4 h-4 mr-1 flex-shrink-0" />
          Saved successfully
        </div>
      )}

      <Button
        variant="primary"
        className="w-full"
        onClick={handleSave}
        disabled={saving}
      >
        <Save className="w-4 h-4 mr-2" />
        {saving ? 'Saving...' : 'Save Prices'}
      </Button>
    </div>
  );
}
