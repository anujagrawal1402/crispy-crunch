import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Package, Layers, HeartHandshake, ArrowRight, MessageCircle } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { getActiveProducts, mapDbProductToLocal } from '../services/products';
import { submitB2BEnquiry } from '../services/enquiries';
import { Product } from '../data/products';
import { brandConfig } from '../config/brand';

const reasons = [
  { 
    title: "Premium Grades", 
    desc: "Multiple makhana grades to meet different business requirements.", 
    icon: <ShieldCheck className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Bulk Supply", 
    desc: "Designed for customers requiring larger quantities.", 
    icon: <Package className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Flexible Requirements", 
    desc: "Different grades and quantities can be discussed based on business needs.", 
    icon: <Layers className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Reliable Service", 
    desc: "Professional communication and customer-focused service.", 
    icon: <HeartHandshake className="w-8 h-8 text-primary" /> 
  }
];

const steps = [
  { num: "01", title: "Choose Your Grade", desc: "Select the makhana grade that matches your requirement." },
  { num: "02", title: "Share Your Requirement", desc: "Tell us the quantity and business requirement." },
  { num: "03", title: "Receive a Quote", desc: "Our team can review the requirement and provide pricing information." },
  { num: "04", title: "Confirm Your Order", desc: "Finalize the requirement and proceed with the business order." },
];

export default function B2B() {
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
    company: '',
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
    if (!formData.company.trim()) newErrors.company = 'Company Name is required.';
    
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
    } else if (isNaN(qty) || qty < 500) {
      newErrors.quantity = 'Minimum B2B order quantity is 500 KG.';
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
        // Find the selected product to get its db_id
        // We match by name since the select options use product.name
        const selectedProduct = activeProducts.find(p => p.grade === formData.grade || p.name === formData.grade || p.id === formData.grade);
        const productId = selectedProduct?.db_id;

        await submitB2BEnquiry({
          full_name: formData.fullName,
          company_name: formData.company,
          email: formData.email,
          phone: formData.mobile,
          product_id: productId,
          quantity_kg: parseInt(formData.quantity, 10),
          additional_requirements: formData.message
        });

        setIsSubmitted(true);
      } catch (err: any) {
        console.error('Failed to submit B2B enquiry', err);
        setSubmitError(err.message || 'Failed to submit your enquiry. Please try again or contact us via WhatsApp.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const whatsappNumber = brandConfig.contact.phone.replace(/\D/g, '');
  const whatsappMessage = encodeURIComponent(`Hello ${brandConfig.name}, I am interested in bulk ordering makhana. Please share details.`);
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
              <div className="inline-flex items-center text-primary font-bold tracking-widest uppercase text-sm mb-2">
                <span className="w-8 h-px bg-primary mr-3"></span>
                B2B Bulk Supply
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                Premium Makhana for Your Business
              </h1>
              <p className="text-lg text-text-muted leading-relaxed">
                Source high-quality, graded Fox Nuts directly from processing units. We provide consistent supply for distributors, brands, and culinary enterprises.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button onClick={scrollToForm} variant="primary" className="px-8 py-3 text-lg">
                  Request Quote
                </Button>
                <Button onClick={scrollToProducts} variant="outline" className="px-8 py-3 text-lg">
                  View Grades
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-square md:aspect-auto md:h-[500px] rounded-[var(--border-radius-lg)] overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=1200&auto=format&fit=crop" 
                alt="Bulk Makhana Sacks" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                <div className="bg-white/95 backdrop-blur-sm p-4 rounded-[var(--border-radius-md)] shadow-lg max-w-xs">
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <span className="font-bold text-text-primary text-sm">Quality Assured</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">Every batch is strictly graded to maintain uniform size and consistent crunch.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Section className="py-20 bg-background">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">Why Partner With Us?</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">We understand the demands of commercial supply chains and are built to deliver consistency at scale.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border text-center hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-6">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{reason.title}</h3>
                <p className="text-text-muted leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3 & 4. BULK PRODUCT GRADES */}
      <Section className="bg-surface border-t border-border relative">
        <div id="products-section" ref={productsRef} className="absolute -top-24" />
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Available for Bulk Supply</h2>
            <p className="text-text-muted text-lg">Minimum order quantity: 500 KG</p>
          </div>
          
          {loading ? (
             <div className="text-center py-10 text-text-muted">Loading bulk products...</div>
          ) : activeProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {activeProducts.map((product, index) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  viewMode="b2b" 
                  index={index} 
                />
              ))}
            </div>
          ) : (
             <div className="text-center py-10 text-text-muted">No bulk products available at the moment.</div>
          )}
        </Container>
      </Section>

      {/* 5. ORDER PROCESS */}
      <Section className="py-20 bg-background">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">How to Order</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">A streamlined process to ensure you get exactly what you need.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-border -z-10"></div>
            {steps.map((step, idx) => (
              <div key={idx} className="relative text-center">
                <div className="w-24 h-24 mx-auto bg-surface border-2 border-primary text-primary rounded-full flex items-center justify-center text-2xl font-bold mb-6 bg-white z-10 relative">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. ENQUIRY FORM */}
      <Section className="bg-surface border-t border-border relative">
        <div id="enquiry-form" ref={formRef} className="absolute -top-24" />
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-12 bg-white rounded-[var(--border-radius-lg)] shadow-lg overflow-hidden border border-border">
              
              <div className="lg:col-span-2 bg-text-primary p-10 text-white flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Request a Quote</h2>
                  <p className="text-gray-300 leading-relaxed mb-8">
                    Fill out the form with your requirements and our bulk sales team will get back to you with pricing and shipping details.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Package className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm mb-1">Minimum Order</h4>
                        <p className="text-gray-400 text-sm">500 KG across all grades</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm mb-1">Direct Contact</h4>
                        <a href={`mailto:${brandConfig.contact.email}`} className="text-gray-400 text-sm hover:text-white transition-colors">{brandConfig.contact.email}</a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/10">
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-secondary transition-colors font-medium"
                  >
                    Chat on WhatsApp <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <div className="lg:col-span-3 p-10">
                {isSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-text-primary">Request Sent!</h3>
                    <p className="text-text-muted">Thank you for your interest. Our bulk sales team will contact you shortly with a personalized quote.</p>
                    <Button variant="outline" className="mt-4" onClick={() => setIsSubmitted(false)}>
                      Send Another Request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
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
                          placeholder="John Doe"
                        />
                        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                      </div>
                      
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="company">
                          Company Name *
                        </label>
                        <input 
                          type="text" 
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.company ? 'border-red-400' : 'border-border'}`}
                          placeholder="Acme Foods Ltd."
                        />
                        {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                          placeholder="john@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                      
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
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="quantity">
                          Quantity (in KG) *
                        </label>
                        <input 
                          type="number" 
                          id="quantity"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleChange}
                          min="500"
                          step="100"
                          className={`w-full px-4 py-3 bg-background border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.quantity ? 'border-red-400' : 'border-border'}`}
                          placeholder="Min. 500"
                        />
                        {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-text-primary" htmlFor="message">
                        Additional Requirements (Optional)
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-background border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-none"
                        placeholder="Any specific packaging requirements or delivery details..."
                      />
                    </div>

                    {submitError && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-[var(--border-radius-sm)] mb-6 border border-red-100">
                        {submitError}
                      </div>
                    )}

                    <Button type="submit" variant="primary" className="w-full py-4 text-lg" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit Bulk Enquiry'}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>

    </div>
  );
}
