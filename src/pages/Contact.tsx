import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Phone, MessageCircle, MapPin, Box, Package, List, Send, CheckCircle2 } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { brandConfig } from '../config/brand';
import { submitContactMessage } from '../services/enquiries';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format.';
    }
    
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    
    if (validate()) {
      setIsSubmitting(true);
      
      try {
        await submitContactMessage({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone || undefined,
          subject: formData.subject,
          message: formData.message
        });

        setIsSubmitted(true);
      } catch (err: any) {
        console.error('Failed to submit contact message', err);
        setSubmitError(err.message || 'Failed to send your message. Please try again or contact us via WhatsApp.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Helper URLs
  const phoneCallUrl = `tel:${brandConfig.contact.phone.replace(/[^\d+]/g, '')}`;
  const whatsappNumber = brandConfig.contact.phone.replace(/\D/g, '');
  const whatsappMsg = encodeURIComponent(`Hello ${brandConfig.name}, I would like to know more about your makhana products.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brandConfig.contact.location)}`;

  return (
    <div className="flex flex-col flex-1 bg-background">
      
      {/* 1 & 2. HERO */}
      <Section className="bg-surface relative pt-16 md:pt-24 pb-20 border-b border-border text-center overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-bl-[100%] pointer-events-none" />
        <Container className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight">
              Let's Connect
            </h1>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl mx-auto">
              Have a question about our makhana, bulk requirements, or retail products? We're happy to hear from you.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* 3 & 4. CONTACT CARDS */}
      <Section className="bg-background pt-12 pb-16">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Email */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm flex flex-col items-center text-center h-full"
            >
              <div className="w-14 h-14 bg-secondary text-primary rounded-full flex items-center justify-center mb-6">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Email Us</h3>
              <p className="text-text-muted text-sm mb-4 flex-1">
                Send us your questions or requirements by email.
              </p>
              <p className="font-bold text-text-primary mb-6">{brandConfig.contact.email}</p>
              <a href={`mailto:${brandConfig.contact.email}`} className="w-full focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-auto">
                <Button variant="outline" className="w-full bg-background">Send Email</Button>
              </a>
            </motion.div>

            {/* Call */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm flex flex-col items-center text-center h-full"
            >
              <div className="w-14 h-14 bg-secondary text-primary rounded-full flex items-center justify-center mb-6">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Call Us</h3>
              <p className="text-text-muted text-sm mb-4 flex-1">
                Speak with us directly about your requirement.
              </p>
              <p className="font-bold text-text-primary mb-6">{brandConfig.contact.phone}</p>
              <a href={phoneCallUrl} className="w-full focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-auto">
                <Button variant="outline" className="w-full bg-background">Call Now</Button>
              </a>
            </motion.div>

            {/* WhatsApp */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm flex flex-col items-center text-center h-full"
            >
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">WhatsApp</h3>
              <p className="text-text-muted text-sm mb-4 flex-1">
                Chat with us for quick product or requirement-related queries.
              </p>
              <p className="font-bold text-text-primary mb-6">{brandConfig.contact.phone}</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-auto">
                <Button variant="primary" className="w-full shadow-sm">Chat on WhatsApp</Button>
              </a>
            </motion.div>

            {/* Location */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm flex flex-col items-center text-center h-full"
            >
              <div className="w-14 h-14 bg-secondary text-primary rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Visit / Location</h3>
              <p className="text-text-muted text-sm mb-4 flex-1">
                Our registered business address for correspondence.
              </p>
              <p className="font-bold text-text-primary mb-6 line-clamp-2">{brandConfig.contact.location}</p>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="w-full focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-auto">
                <Button variant="outline" className="w-full bg-background">View Location</Button>
              </a>
            </motion.div>

          </div>
        </Container>
      </Section>

      {/* 5, 6, 7. ENQUIRY FORM */}
      <Section className="bg-surface border-y border-border py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-background border border-border rounded-[var(--border-radius-lg)] shadow-lg overflow-hidden"
            >
              <div className="bg-secondary/30 p-8 border-b border-border text-center">
                <h2 className="text-3xl font-bold text-text-primary mb-2">Send Us a Message</h2>
                <p className="text-text-muted">Fill out the form below and our team will respond shortly.</p>
              </div>
              
              <div className="p-8 md:p-10">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-surface border border-primary/20 rounded-[var(--border-radius)] p-8 text-center"
                  >
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-text-primary mb-4">Message Prepared Successfully!</h3>
                    <p className="text-text-muted text-lg max-w-lg mx-auto">
                      Thank you for contacting {brandConfig.name}. Your message has been prepared successfully. Our team will get back to you.
                    </p>
                    <Button 
                      variant="outline" 
                      className="mt-8 bg-background"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Full Name */}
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
                          className={`w-full px-4 py-3 bg-surface border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.fullName ? 'border-red-400' : 'border-border'}`}
                          placeholder="Your Name"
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
                          className={`w-full px-4 py-3 bg-surface border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.email ? 'border-red-400' : 'border-border'}`}
                          placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>

                      {/* Phone (Optional) */}
                      <div className="space-y-2 md:col-span-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="phone">
                          Phone Number
                        </label>
                        <input 
                          type="tel" 
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-surface border border-border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                          placeholder="Your Mobile Number (Optional)"
                        />
                      </div>

                      {/* Subject */}
                      <div className="space-y-2 md:col-span-2">
                        <label className="block text-sm font-semibold text-text-primary" htmlFor="subject">
                          Subject *
                        </label>
                        <input 
                          type="text" 
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-surface border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow ${errors.subject ? 'border-red-400' : 'border-border'}`}
                          placeholder="How can we help you?"
                        />
                        {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
                      </div>
                    </div>
                    
                    {/* Message */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-text-primary" htmlFor="message">
                        Message *
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-surface border rounded-[var(--border-radius-sm)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-y ${errors.message ? 'border-red-400' : 'border-border'}`}
                        placeholder="Please provide details about your inquiry..."
                      />
                      {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                    </div>

                    {submitError && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-[var(--border-radius-sm)] mb-6 border border-red-100">
                        {submitError}
                      </div>
                    )}
                    
                    <div className="pt-4 border-t border-border flex justify-end">
                      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto px-12 shadow-sm" disabled={isSubmitting}>
                        <Send className="w-4 h-4 mr-2" />
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 10. MAP / LOCATION SECTION */}
      <Section className="bg-background py-16">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text-primary mb-8">Our Location</h2>
            <div className="bg-surface border border-border rounded-[var(--border-radius-lg)] p-8 shadow-sm flex flex-col items-center">
              <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Registered Address</h3>
              <p className="text-text-muted text-lg max-w-md mx-auto mb-6">
                {brandConfig.contact.location}
              </p>
              <p className="text-sm text-text-muted/70 italic mb-6">
                Note: This is our current correspondence address.
              </p>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <Button variant="outline" className="bg-background">View on Google Maps</Button>
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. QUICK BUSINESS LINKS */}
      <Section className="bg-secondary/30 py-16 border-t border-border">
        <Container>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-text-primary">What Are You Looking For?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* B2B */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm text-center"
            >
              <Box className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-2">B2B Bulk Supply</h3>
              <p className="text-primary font-bold text-sm mb-6">Minimum Order: 500 KG</p>
              <Link to="/b2b" className="block focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <Button variant="outline" className="w-full bg-background">Explore B2B</Button>
              </Link>
            </motion.div>

            {/* B2C */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm text-center"
            >
              <Package className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-2">B2C Retail</h3>
              <p className="text-primary font-bold text-sm mb-6">Retail Pack: 250g</p>
              <Link to="/b2c" className="block focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <Button variant="outline" className="w-full bg-background">Explore B2C</Button>
              </Link>
            </motion.div>

            {/* Products */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface p-8 rounded-[var(--border-radius-lg)] border border-border shadow-sm text-center"
            >
              <List className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-text-primary mb-2">Our Products</h3>
              <p className="text-primary font-bold text-sm mb-6">5 Makhana Grades</p>
              <Link to="/products" className="block focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <Button variant="outline" className="w-full bg-background">View Products</Button>
              </Link>
            </motion.div>

          </div>
        </Container>
      </Section>

      {/* 9. BUSINESS CONTACT CTA */}
      <Section className="bg-surface border-t border-border text-center py-16">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Have a Bulk Requirement?</h2>
            <p className="text-text-muted text-lg mb-8">
              Looking for makhana in larger quantities? Explore our B2B bulk supply options.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/b2b" className="w-full sm:w-auto focus:outline-none rounded-sm focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <Button variant="primary" size="lg" className="w-full shadow-md">
                  Get Bulk Quote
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

