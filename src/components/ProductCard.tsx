import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Package, Box } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './Button';

export type ProductViewMode = 'b2b' | 'b2c';

interface ProductCardProps {
  product: Product;
  viewMode: ProductViewMode;
  index?: number;
}

export function ProductCard({ product, viewMode, index = 0 }: ProductCardProps) {
  const isB2B = viewMode === 'b2b';
  
  // Format pricing string based on requirements
  const displayPrice = isB2B 
    ? (product.b2bPrice ? `₹${product.b2bPrice} / KG` : '₹___ / KG')
    : (product.b2cPrice ? `₹${product.b2cPrice} / ${product.b2cPackSize}` : `₹___ / ${product.b2cPackSize}`);

  const displayQuantity = isB2B
    ? `Min. Order: ${product.b2bMinimumOrder}`
    : `Pack Size: ${product.b2cPackSize}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="bg-surface border border-border rounded-[var(--border-radius-lg)] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
    >
      <Link to={`/products/${product.id}`} className="block relative aspect-[4/3] overflow-hidden bg-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset">
        <motion.img 
          src={product.image || undefined} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-3 right-3 bg-surface/95 backdrop-blur-sm border border-border text-text-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm">
          Grade: {product.grade}
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-2">
          <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors focus:outline-none rounded-sm">
            <h3 className="text-xl font-bold text-text-primary">{product.name}</h3>
          </Link>
          <p className="text-primary font-medium text-sm mt-1">{product.grade}</p>
        </div>
        
        <p className="text-text-muted text-sm line-clamp-2 mb-6 flex-1">
          {product.shortDescription}
        </p>
        
        <div className="bg-background rounded-[var(--border-radius)] p-4 mb-6 border border-border/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-text-muted font-medium uppercase tracking-wider">
              {isB2B ? 'Bulk Pricing' : 'Retail Pricing'}
            </span>
            <span className="text-lg font-bold text-text-primary">
              {displayPrice}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted font-medium">
            {isB2B ? <Box className="w-4 h-4" /> : <Package className="w-4 h-4" />}
            {displayQuantity}
          </div>
        </div>
        
        <Link to={`/products/${product.id}`} className="block w-full focus:outline-none rounded-[var(--border-radius)]">
          <Button variant="outline" className="w-full bg-surface justify-between group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
            <span>View Details</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
