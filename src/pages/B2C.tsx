import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Package, Star, HeartHandshake, ArrowRight, MessageCircle, Box } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { getActiveProducts, mapDbProductToLocal } from '../services/products';
import { submitB2CEnquiry } from '../services/enquiries';
import { Product } from '../data/products';
import { brandConfig } from '../config/brand';

const reasons = [
  { 
    title: "Carefully Graded", 
    desc: "Choose from multiple makhana grades according to your preference.", 
    icon: <ShieldCheck className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Retail Convenience", 
    desc: "Available in a convenient 250g retail pack format.", 
    icon: <Package className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Premium Presentation", 
    desc: "A clean and premium product experience.", 
    icon: <Star className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Trusted Service", 
    desc: "Professional and customer-focused service.", 
    icon: <HeartHandshake className="w-8 h-8 text-primary" /> 
  }
];

export default function B2C() {
  const formRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const [activeProducts, setActiveProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const dbProducts = await getActiveProducts();
        setActiveProducts(dbProducts.map(mapDbProductToLocal));
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);


  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    grade: '',
    quantity: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format.';
    }
    
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile Number is required.';
    if (!formData.grade) newErrors.grade = 'Please select a makhana grade.';
    
    const qty = parseInt(formData.quantity, 10);
    if (!formData.quantity) {
      newErrors.quantity = 'Quantity is required.';
    } else if (isNaN(qty) || qty < 1) {
      newErrors.quantity = 'Quantity must be at least 1 pack.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (validate()) {
      setIsSubmitting(true);
      
      try {
        const selectedProduct = activeProducts.find(p => p.grade === formData.grade || p.name === formData.grade || p.id === formData.grade);
        const productId = selectedProduct?.db_id;

        await submitB2CEnquiry({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.mobile,
          product_id: productId,
          quantity_packs: parseInt(formData.quantity, 10),
          message: formData.message
        });

        setIsSubmitted(true);
      } catch (err: any) {
        console.error('Failed to submit B2C enquiry', err);
        setSubmitError(err.message || 'Failed to submit your enquiry. Please try again or contact us via WhatsApp.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Format WhatsApp number and message
  const whatsappNumber = brandConfig.contact.phone.replace(/\D/g, '');
  const whatsappMessage = encodeURIComponent(`Hello ${brandConfig.name}, I am interested in your makhana products. Please share more details.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="flex flex-col flex-1 bg-background">
      
      {/* 1 & 2. HERO */}
      <Section className="bg-surface relative pt-16 md:pt-24 pb-20 border-b border-border text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-secondary/50 rounded-br-[100%] pointer-events-none" />
        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex px-4 py-1.5 rounded-full bg-background border border-border shadow-sm text-primary text-sm font-bold tracking-wide uppercase">
                B2C Retail
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight">
                Premium Makhana for Everyday Snacking
              </h1>
              <p className="text-lg text-text-muted leading-relaxed max-w-xl">
                {brandConfig.name} is a premium brand offering carefully graded makhana in convenient retail packs for your enjoyment.
              </p>
              
              <div className="inline-block px-6 py-3 bg-secondary rounded-[var(--border-radius)] border border-primary/20 mb-2">
                <span className="text-primary font-bold text-xl">Retail Pack: 250g</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button variant="primary" size="lg" onClick={scrollToProducts} className="shadow-md">
                  Explore Makhana
                </Button>
                <Button variant="outline" size="lg" onClick={scrollToForm} className="bg-background shadow-sm">
                  Enquire Now
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-square md:aspect-[4/3] rounded-[var(--border-radius-lg)] overflow-hidden shadow-lg border border-border"
            >
              <img 
                src="https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=1200&auto=format&fit=crop" 
                alt="Premium Makhana" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 5. WHY CHOOSE OUR RETAIL MAKHANA */}
      <Section className="bg-background">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Why Choose {brandConfig.name}?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((item, idx) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-surface p-6 rounded-[var(--border-radius-lg)] border border-border shadow-sm flex flex-col items-center text-center"
              >
                <div className="inline-flex justify-center items-center w-14 h-14 rounded-full bg-secondary mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. RETAIL PACK HIGHLIGHT */}
      <Section className="bg-surface border-y border-border">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-square md:aspect-[4/3] rounded-[var(--border-radius-lg)] overflow-hidden shadow-md border border-border order-2 md:order-1"
            >
              <img 
                src="https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop" 
                alt="250g Retail Pack" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 order-1 md:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary">The Perfect 250g Pack</h2>
              <div className="text-5xl font-bold text-primary tracking-tight">250g</div>
              <p className="text-text-muted text-lg leading-relaxed">
                A convenient retail quantity for customers who want to enjoy and explore premium makhana at home. Ideal for everyday snacking and culinary uses.
              </p>
              <Button variant="primary" onClick={scrollToProducts}>Explore Grades</Button>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 7. HOW TO CHOOSE A GRADE */}
      <Section className="bg-background">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Find the Grade That Fits You</h2>
            <p className="text-text-muted text-lg leading-relaxed">
              {brandConfig.name} offers multiple makhana grades based on size (measured in 'Suta'). Customers can explore the available options based on their personal preference and culinary requirements.
            </p>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {['4 Suta', '4.5 Suta', '5 Suta', '6 Suta', '7 Suta'].map((grade, idx) => (
              <motion.div 
                key={grade}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="px-6 py-3 bg-surface border border-border rounded-full font-bold text-text-primary shadow-sm"
              >
                {grade}
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3 & 4. RETAIL PRODUCT GRADES */}
      <Section className="bg-surface border-t border-border relative">
        <div id="products-section" ref={productsRef} className="absolute -top-24" />
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Choose Your Makhana Grade</h2>
            <p className="text-text-muted text-lg">Explore our retail offerings in 250g packs.</p>
          </div>
          
          {loading ? (
             <div className="text-center py-10 text-text-muted">Loading retail products...</div>
          ) : activeProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {activeProducts.map((product, index) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  viewMode="b2c" 
                  index={index} 
                />
              ))}
            </div>
          ) : (
             <div className="text-center py-10 text-text-muted">No retail products available at the moment.</div>
          )}
        </Container>
      </Section>

      {/* 8 & 9 & 10. ENQUIRY FORM UI */}
      <Section className="bg-background relative pb-16">
        <div id="enquiry-form" ref={formRef} className="absolute -top-24" />
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="bg-surface border border-border rounded-[var(--border-radius-lg)] shadow-lg overflow-hidden">
              <div className="bg-secondary/30 p-8 border-b border-border text-center">
                <h2 className="text-3xl font-bold text-text-primary mb-2">Enquire About a Product</h2>
                <p className="text-text-muted">Fill out the form below and our team will get back to you.</p>
              </div>
              
              <div className="p-8 md:p-10">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-secondary/50 border border-primary/30 rounded-[var(--border-radius)] p-8 text-center"
                  >
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-text-primary mb-4">Enquiry Submitted!</h3>
                    <p className="text-text-muted text-lg max-w-lg mx-auto">
                      Thank you! Your enquiry has been prepared successfully. Our team will contact you regarding your requirement.
                    </p>
                    <Button 
                      variant="outline" 
                      className="mt-8 bg-background"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Submit Another Enquiry
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div className="space-y-2 md:col-span-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="fullName">
                          Full Name *
                        </label>
                        <input 
                          type="text" 
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.fullName ? 'border-red-400' : 'border-border'}`}
                          placeholder="Jane Doe"
                        />
                        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                      </div>
                      
                      {/* Email */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="email">
                          Email Address *
                        </label>
                        <input 
                          type="email" 
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.email ? 'border-red-400' : 'border-border'}`}
                          placeholder="jane@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                      
                      {/* Mobile */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="mobile">
                          Mobile Number *
                        </label>
                        <input 
                          type="tel" 
                          id="mobile"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.mobile ? 'border-red-400' : 'border-border'}`}
                          placeholder="+91 98765 43210"
                        />
                        {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
                      </div>
                      
                      {/* Grade */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="grade">
                          Makhana Grade *
                        </label>
                        <select 
                          id="grade"
                          name="grade"
                          value={formData.grade}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.grade ? 'border-red-400' : 'border-border'}`}
                        >
                          <option value="">Select a grade</option>
                          {activeProducts.map(p => (
                            <option key={p.id} value={p.grade}>{p.grade}</option>
                          ))}
                        </select>
                        {errors.grade && <p className="text-red-500 text-sm mt-1">{errors.grade}</p>}
                      </div>
                      
                      {/* Quantity */}
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="quantity">
                          Quantity (Number of 250g Packs) *
                        </label>
                        <input 
                          type="number" 
                          id="quantity"
                          name="quantity"
                          min="1"
                          value={formData.quantity}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.quantity ? 'border-red-400' : 'border-border'}`}
                          placeholder="e.g. 2 for two 250g packs"
                        />
                        {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
                        <p className="text-xs text-text-muted mt-1">1 = one 250g pack</p>
                      </div>
                    </div>
                    
                    {/* Message */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-text-primary" htmlFor="message">
                        Message (Optional)
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-y"
                        placeholder="Any questions or specific delivery notes..."
                      />
                    </div>

                    {submitError && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-[var(--border-radius-sm)] mb-6 border border-red-100">
                        {submitError}
                      </div>
                    )}
                    
                    <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
                      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto px-12 shadow-sm" disabled={isSubmitting}>
                        {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                      </Button>
                      
                      {/* 11. WHATSAPP CTA inside form area */}
                      <div className="flex items-center gap-3 text-sm text-text-muted">
                        <span>Prefer to chat?</span>
                        <a 
                          href={whatsappUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-bold text-primary hover:text-primary-hover transition-colors focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        >
                          <MessageCircle className="w-5 h-5" />
                          Chat on WhatsApp
                        </a>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 13. B2B CROSS-LINK */}
      <Section className="bg-secondary/40 border-t border-border py-12">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary flex-shrink-0">
                <Box className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary">Buying in Bulk?</h3>
                <p className="text-text-muted">If you are looking for makhana in bulk quantities, explore our B2B supply options.</p>
                <p className="text-primary font-bold text-sm mt-1">Minimum B2B Order: 500 KG</p>
              </div>
            </div>
            <Link to="/b2b" className="w-full md:w-auto shrink-0 focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
              <Button variant="outline" className="w-full bg-background">Explore B2B</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* 12. B2C FINAL CTA */}
      <Section className="bg-surface border-t border-border text-center pb-16">
        <Container>
          <div className="max-w-2xl mx-auto pt-8">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Ready to Try {brandConfig.name}?</h2>
            <p className="text-text-muted text-lg mb-8">
              Explore our makhana grades or contact us for more information.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/products" className="w-full sm:w-auto focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <Button variant="primary" size="lg" className="w-full shadow-md">
                  Explore Products
                </Button>
              </Link>
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <Button variant="outline" size="lg" className="w-full bg-background shadow-sm border-primary/20 text-primary hover:bg-secondary">
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

