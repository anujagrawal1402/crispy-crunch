import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { brandConfig } from '../config/brand';
import { Container } from '../components/Container';
import { useAuth } from '../contexts/AuthContext';

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'B2B', path: '/b2b' },
    { name: 'B2C', path: '/b2c' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <header className="border-b border-border bg-surface/90 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-all duration-300">
        <Container className="h-16 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl text-primary tracking-tight z-50 hover:opacity-80 transition-opacity">
            {brandConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-1 items-center">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className="relative px-3 py-2 text-sm font-medium transition-colors hover:text-primary group"
                >
                  <span className={`relative z-10 ${isActive ? 'text-primary' : 'text-text-muted group-hover:text-primary'}`}>
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary/10 rounded-md"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">
                  Dashboard
                </Link>
                {profile?.role === 'admin' && (
                  <Link to="/admin" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">
                    Admin
                  </Link>
                )}
                <button 
                  onClick={async () => {
                    await signOut();
                    navigate('/');
                  }}
                  className="text-sm font-medium bg-surface text-text-primary border border-border px-4 py-2 rounded-[var(--border-radius-sm)] hover:bg-background transition-colors"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="text-sm font-medium bg-primary text-white px-4 py-2 rounded-[var(--border-radius-sm)] hover:bg-primary-hover transition-colors">
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 -mr-2 text-text-primary z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </Container>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-surface/95 backdrop-blur-lg border-b border-border shadow-lg flex flex-col p-4 z-40"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-medium py-3 border-b border-border/50 transition-colors ${
                  location.pathname === link.path ? 'text-primary bg-primary/5 px-2 rounded-sm' : 'text-text-primary px-2 hover:bg-surface-hover'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex flex-col gap-3 pt-4 px-2">
              {user ? (
                <>
                  <Link 
                    to="/dashboard" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium text-text-primary py-2"
                  >
                    Dashboard
                  </Link>
                  {profile?.role === 'admin' && (
                    <Link 
                      to="/admin" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-base font-medium text-text-primary py-2"
                    >
                      Admin
                    </Link>
                  )}
                  <button 
                    onClick={async () => {
                      setIsMobileMenuOpen(false);
                      await signOut();
                      navigate('/');
                    }}
                    className="text-base font-medium bg-surface text-text-primary border border-border px-4 py-3 rounded-[var(--border-radius-sm)] text-center mt-2"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium text-text-primary py-2 text-center border border-border rounded-[var(--border-radius-sm)]"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/signup" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium bg-primary text-white py-3 rounded-[var(--border-radius-sm)] text-center mt-2"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-surface pt-12 pb-8 mt-auto">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">{brandConfig.name}</h3>
              <p className="text-sm text-text-muted mb-2">{brandConfig.company}</p>
              <p className="text-sm text-text-muted">{brandConfig.tagline}</p>
            </div>
            <div>
              <h4 className="text-base font-semibold text-text-primary mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><Link to="/home" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/products" className="hover:text-primary transition-colors">Products</Link></li>
                <li><Link to="/b2b" className="hover:text-primary transition-colors">B2B</Link></li>
                <li><Link to="/b2c" className="hover:text-primary transition-colors">B2C</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-base font-semibold text-text-primary mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li>{brandConfig.contact.email}</li>
                <li>{brandConfig.contact.phone}</li>
                <li>{brandConfig.contact.location}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
            <div>
              &copy; {new Date().getFullYear()} {brandConfig.name} {brandConfig.company}. All rights reserved.
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
