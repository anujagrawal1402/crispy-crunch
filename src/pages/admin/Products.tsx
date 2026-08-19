import React, { useState, useEffect } from 'react';
import { getProducts, toggleProductStatus, DbProduct } from '../../services/products';
import { ProductForm } from '../../components/admin/ProductForm';
import { Button } from '../../components/Button';
import { Edit2, EyeOff, Eye, Plus, AlertCircle } from 'lucide-react';

export function AdminProducts() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<DbProduct | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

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

  const handleAdd = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleEdit = (product: DbProduct) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setSuccessMessage(editingProduct ? 'Product updated successfully.' : 'Product added successfully.');
    fetchProducts();
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleToggleStatus = async (product: DbProduct) => {
    const action = product.is_active ? 'deactivate' : 'activate';
    if (!window.confirm(`Are you sure you want to ${action} ${product.name} (${product.grade})?`)) {
      return;
    }

    try {
      await toggleProductStatus(product.id, !product.is_active);
      setSuccessMessage(`Product ${action}d successfully.`);
      fetchProducts();
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Failed to toggle status:', err);
      setError('Could not update product status.');
    }
  };

  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Products</h2>
          <p className="text-sm text-text-muted mt-1">Manage your catalog, pricing, and availability.</p>
        </div>
        <Button onClick={handleAdd} className="shrink-0 flex items-center gap-2">
          <Plus size={18} />
          Add Product
        </Button>
      </div>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-[var(--border-radius-sm)] border border-green-200 text-sm font-medium">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-[var(--border-radius-sm)] border border-red-200 text-sm flex items-center gap-2">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="bg-white rounded-[var(--border-radius-lg)] border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface border-b border-border text-sm text-text-muted">
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Grade</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">B2B Price (₹/KG)</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">B2C Price (₹/Pack)</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">Min Order (B2B)</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-text-muted">
                    No products found. Click "Add Product" to create one.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="border-b border-border hover:bg-surface/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{product.grade}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {product.b2b_price !== null ? `₹${product.b2b_price.toFixed(2)}` : <span className="text-text-muted italic">Not Set</span>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {product.b2c_price !== null ? `₹${product.b2c_price.toFixed(2)}` : <span className="text-text-muted italic">Not Set</span>}
                      <span className="text-xs text-text-muted block">{product.b2c_pack_size}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{product.b2b_minimum_order} KG</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${product.is_active ? 'bg-green-100 text-green-800' : 'bg-surface text-text-muted'}`}>
                        {product.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="p-2 text-text-muted hover:text-primary transition-colors inline-flex items-center"
                        title="Edit Product"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleToggleStatus(product)}
                        className={`p-2 transition-colors inline-flex items-center ${product.is_active ? 'text-text-muted hover:text-red-600' : 'text-text-muted hover:text-green-600'}`}
                        title={product.is_active ? 'Deactivate Product' : 'Activate Product'}
                      >
                        {product.is_active ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isFormOpen && (
        <ProductForm 
          product={editingProduct} 
          onClose={() => setIsFormOpen(false)} 
          onSuccess={handleFormSuccess} 
        />
      )}
    </div>
  );
}
