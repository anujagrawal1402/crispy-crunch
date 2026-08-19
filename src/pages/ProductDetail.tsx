import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Box, Package, CheckCircle2 } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { getProductBySlug, mapDbProductToLocal } from '../services/products';
import { Product } from '../data/products';

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) return;
      try {
        setLoading(true);
        const dbProduct = await getProductBySlug(productId);
        // Only show if active
        if (dbProduct && dbProduct.is_active) {
          setProduct(mapDbProductToLocal(dbProduct));
        } else {
          setProduct(null);
        }
        setError(null);
      } catch (err: any) {
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <Section className="min-h-[60vh] flex items-center justify-center bg-background">
        <Container className="text-center text-text-muted">
          Loading product details...
        </Container>
      </Section>
    );
  }

  if (error || !product) {
    return (
      <Section className="min-h-[60vh] flex items-center justify-center bg-background">
        <Container className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-text-primary mb-4">Product Not Found</h1>
          <p className="text-text-muted mb-8">The product you are looking for does not exist or has been removed.</p>
          <Link to="/products">
            <Button variant="primary" className="w-full">Return to Products</Button>
          </Link>
        </Container>
      </Section>
    );
  }

  // Fallback for missing gallery
  const gallery = product.gallery && product.gallery.length > 0 
    ? product.gallery 
    : [product.image || ''];

  return (
    <div className="flex flex-col flex-1 bg-background pb-20">
      
      {/* BREADCRUMBS & BACK */}
      <div className="bg-surface border-b border-border py-4">
        <Container>
          <Link to="/products" className="inline-flex items-center text-sm font-medium text-text-muted hover:text-primary transition-colors focus:outline-none rounded-sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
        </Container>
      </div>

      <Section className="pt-8 md:pt-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* IMAGE GALLERY */}
            <div className="space-y-6">
              {/* Main Image Stage */}
              <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-surface rounded-[var(--border-radius-lg)] border border-border overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={gallery[activeImage] || product.image || undefined}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                {/* Grade Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-border shadow-sm">
                  <span className="font-bold text-primary">{product.grade}</span>
                </div>
              </div>

              {/* Thumbnails */}
              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative aspect-square rounded-[var(--border-radius-md)] overflow-hidden border-2 transition-all focus:outline-none ${
                        activeImage === idx ? 'border-primary shadow-sm' : 'border-transparent hover:border-border'
                      }`}
                    >
                      <img src={img || product.image || undefined} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* PRODUCT INFO */}
            <div className="flex flex-col">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
                  {product.name}
                </h1>
                <p className="text-xl text-text-muted mb-8 leading-relaxed">
                  {product.shortDescription}
                </p>

                {/* PRICING & SPECS CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                  {/* B2B Card */}
                  <div className="bg-surface p-6 rounded-[var(--border-radius-lg)] border border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Package className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-text-primary">B2B Bulk</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm text-text-muted">Price</span>
                        <span className="font-bold text-lg text-text-primary">
                          {product.b2bPrice ? `₹${product.b2bPrice} / KG` : '₹___ / KG'}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm text-text-muted">Min. Order</span>
                        <span className="font-medium text-text-primary">{product.b2bMinimumOrder} KG</span>
                      </div>
                    </div>
                    <Link to="/contact" className="mt-6 block w-full">
                      <Button variant="outline" className="w-full">Request Quote</Button>
                    </Link>
                  </div>

                  {/* B2C Card */}
                  <div className="bg-white p-6 rounded-[var(--border-radius-lg)] border border-border shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-text-primary">
                        <Box className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-text-primary">B2C Retail</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm text-text-muted">Price</span>
                        <span className="font-bold text-lg text-text-primary">
                          {product.b2cPrice ? `₹${product.b2cPrice} / ${product.b2cPackSize}` : `₹___ / ${product.b2cPackSize}`}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm text-text-muted">Pack Size</span>
                        <span className="font-medium text-text-primary">{product.b2cPackSize}</span>
                      </div>
                    </div>
                    <Link to="/b2c" className="mt-6 block w-full">
                      <Button variant="primary" className="w-full">Buy Now</Button>
                    </Link>
                  </div>
                </div>

                {/* DETAILED DESCRIPTION */}
                <div className="prose prose-earthy max-w-none mb-10">
                  <h3 className="text-xl font-bold text-text-primary mb-4 border-b border-border pb-2">Product Description</h3>
                  <p className="text-text-muted whitespace-pre-line leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* KEY BENEFITS */}
                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-4">Quality Assurance</h3>
                  <ul className="space-y-3">
                    {[
                      'Hand-picked and precision graded',
                      '100% natural, no preservatives',
                      'Hygienically packed to retain crunch',
                      'Rich in protein and essential minerals'
                    ].map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-text-muted">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            </div>

          </div>
        </Container>
      </Section>
    </div>
  );
}
