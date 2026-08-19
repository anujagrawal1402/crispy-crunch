import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { brandConfig } from '../config/brand';

export default function Landing() {
  return (
    <div className="flex flex-col flex-1">
      <Section className="relative overflow-hidden flex-1 flex items-center min-h-[80vh]">
        {/* Soft background decorative blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[50%] bg-primary/5 rounded-full blur-3xl mix-blend-multiply" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-3xl mix-blend-multiply" />
        </div>

        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-2xl z-10"
            >
              <div className="inline-flex items-center px-4 py-1.5 mb-8 rounded-full bg-surface border border-border shadow-sm text-primary text-sm font-semibold tracking-wide">
                {brandConfig.company}
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary mb-6 tracking-tight">
                {brandConfig.name}
              </h1>
              
              <h2 className="text-2xl sm:text-3xl font-medium text-text-muted mb-8 max-w-lg leading-snug">
                {brandConfig.tagline}
              </h2>
              
              <p className="text-lg text-text-muted mb-10 max-w-xl leading-relaxed">
                Discover the finest selection of premium makhana, carefully sourced and perfectly roasted. Whether you're a retail customer looking for a healthy snack or a bulk buyer seeking quality supply, we deliver excellence in every bite.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/b2b" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full shadow-md hover:shadow-lg">
                    Explore B2B
                  </Button>
                </Link>
                <Link to="/b2c" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full bg-surface hover:bg-surface-hover shadow-sm">
                    Explore B2C
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative z-10 lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none"
            >
              <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] relative rounded-[var(--border-radius-lg)] overflow-hidden shadow-xl border border-border/50 bg-surface">
                {/* Placeholder image - easy to replace later with actual product photography */}
                <img 
                  src="https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=1200&auto=format&fit=crop" 
                  alt={`${brandConfig.name} Premium Makhana`} 
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-text-primary/10 to-transparent pointer-events-none" />
              </div>
              
              {/* Floating quality badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="absolute -bottom-6 -left-6 sm:bottom-8 sm:-left-12 bg-surface p-4 rounded-xl shadow-lg border border-border/60 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">100% Natural</p>
                  <p className="text-xs text-text-muted">Premium Export Quality</p>
                </div>
              </motion.div>
            </motion.div>
            
          </div>
        </Container>
      </Section>
    </div>
  );
}
