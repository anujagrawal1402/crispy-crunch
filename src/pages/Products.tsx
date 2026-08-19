import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { ProductCard, ProductViewMode } from '../components/ProductCard';
import { getActiveProducts, mapDbProductToLocal } from '../services/products';
import { Product } from '../data/products';

export default function Products() {
  const [viewMode, setViewMode] = useState<ProductViewMode>('b2b');
  const [activeProducts, setActiveProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const dbProducts = await getActiveProducts();
        setActiveProducts(dbProducts.map(mapDbProductToLocal));
        setError(null);
      } catch (err: any) {
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col flex-1 bg-background">
      {/* HERO SECTION */}
      <Section className="bg-surface relative pt-12 md:pt-20 pb-12 text-center border-b border-border">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight">
              Our Makhana Collection
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl mx-auto">
              Explore our range of carefully graded makhana for retail and bulk requirements.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* VIEW MODE TOGGLE & CATALOG */}
      <Section className="pt-8 pb-20">
        <Container>
          
          <div className="flex flex-col items-center mb-12">
            {/* SEGMENTED CONTROL */}
            <div className="bg-surface p-1 rounded-full inline-flex border border-border shadow-sm mb-6">
              <button
                onClick={() => setViewMode('b2b')}
                className={`relative px-8 py-2.5 rounded-full text-sm font-bold transition-colors focus:outline-none ${
                  viewMode === 'b2b' ? 'text-white' : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {viewMode === 'b2b' && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">B2B Bulk</span>
              </button>
              <button
                onClick={() => setViewMode('b2c')}
                className={`relative px-8 py-2.5 rounded-full text-sm font-bold transition-colors focus:outline-none ${
                  viewMode === 'b2c' ? 'text-white' : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {viewMode === 'b2c' && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">B2C Retail</span>
              </button>
            </div>

            {/* CONTEXTUAL INFO */}
            <motion.div 
              key={viewMode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              {viewMode === 'b2b' ? (
                <>
                  <h2 className="text-xl font-bold text-text-primary">Bulk Supply</h2>
                  <p className="text-primary font-medium mt-1">Minimum Order: 500 KG</p>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-text-primary">Retail</h2>
                  <p className="text-primary font-medium mt-1">Pack Size: 250g</p>
                </>
              )}
            </motion.div>
          </div>

          {/* PRODUCT GRID */}
          {loading ? (
            <div className="text-center py-20 text-text-muted">
              Loading products...
            </div>
          ) : error ? (
            <div className="text-center py-20 text-red-600">
              {error}
            </div>
          ) : activeProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {activeProducts.map((product, index) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  viewMode={viewMode}
                  index={index} 
                />
              ))}
            </div>
          ) : (
            /* EMPTY STATE */
            <div className="text-center py-20 bg-surface border border-border border-dashed rounded-[var(--border-radius-lg)]">
              <h3 className="text-xl font-semibold text-text-primary mb-2">No products are currently available.</h3>
              <p className="text-text-muted">Please check back later as we update our inventory.</p>
            </div>
          )}
        </Container>
      </Section>
    </div>
  );
}
