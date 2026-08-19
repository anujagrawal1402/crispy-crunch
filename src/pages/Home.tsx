import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Layers, Truck, HeartHandshake, CheckCircle2, ChevronRight } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { brandConfig } from '../config/brand';

const grades = [
  { name: "4 Suta", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=400&auto=format&fit=crop" },
  { name: "4.5 Suta", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=400&auto=format&fit=crop" },
  { name: "5 Suta", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=400&auto=format&fit=crop" },
  { name: "6 Suta", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=400&auto=format&fit=crop" },
  { name: "7 Suta", image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=400&auto=format&fit=crop" },
];

const features = [
  { title: "Premium Quality", desc: "Quality-focused sourcing and selection.", icon: <ShieldCheck className="w-8 h-8 text-primary" /> },
  { title: "Carefully Graded", desc: "Different makhana grades strictly sorted for different requirements.", icon: <Layers className="w-8 h-8 text-primary" /> },
  { title: "Reliable Supply", desc: "Suitable for retail and bulk requirements with consistency.", icon: <Truck className="w-8 h-8 text-primary" /> },
  { title: "Trusted Service", desc: "Professional and customer-focused approach.", icon: <HeartHandshake className="w-8 h-8 text-primary" /> },
];

const promises = [
  "Quality",
  "Consistency",
  "Transparency",
  "Customer satisfaction"
];

import { useWebsiteContent } from '../hooks/useWebsiteContent';

export default function Home() {
  const { getSection } = useWebsiteContent('home');
  
  const heroSection = getSection('home_hero');
  const aboutSection = getSection('home_about');
  const categoriesSection = getSection('home_categories');
  const gradesSection = getSection('home_grades');
  const whyUsSection = getSection('home_why_us');
  const b2bHighlight = getSection('home_b2b_highlight');
  const b2cHighlight = getSection('home_b2c_highlight');
  const promiseSection = getSection('home_promise');
  const ctaSection = getSection('home_cta');

  return (
    <div className="flex flex-col flex-1">
      {/* 2. HERO / INTRODUCTION */}
      <Section className="bg-surface relative overflow-hidden pt-20 md:pt-32 pb-24 md:pb-40 text-center">
        {/* Subtle decorative background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <Container className="relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.h1 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
              className="text-5xl md:text-7xl font-bold text-text-primary tracking-tight leading-tight"
            >
              {heroSection?.title || brandConfig.name}
            </motion.h1>
            <motion.h2 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
              className="text-2xl md:text-3xl text-primary font-medium"
            >
              {heroSection?.subtitle || brandConfig.tagline}
            </motion.h2>
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
              className="text-xl text-text-muted leading-relaxed max-w-2xl mx-auto"
            >
              {heroSection?.content || `${brandConfig.name} provides premium-quality makhana for retail customers and bulk buyers. We ensure the highest standards from sourcing to final delivery.`}
            </motion.p>
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
            >
              <Link to={heroSection?.button_url || "/b2b"} className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  {heroSection?.button_text || "Explore B2B"}
                </Button>
              </Link>
              <Link to="/b2c" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full bg-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                  Explore B2C
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* 3. ABOUT CRISPY CRUNCH */}
      <Section className="bg-background">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">{aboutSection?.title || `About ${brandConfig.name}`}</h2>
              <p className="text-lg text-primary font-medium mb-6">{aboutSection?.subtitle || brandConfig.company}</p>
              <div className="space-y-4 text-text-muted text-lg mb-8">
                <p>
                  {aboutSection?.content || `We are dedicated to delivering the finest premium makhana to our customers. Our focus is on maintaining exceptional quality, consistency, and a reliable supply in every batch we produce.`}
                </p>
                {!aboutSection?.content && (
                  <p>
                    Whether you are looking for quality makhana for your retail store, or need a dependable supply for bulk manufacturing, we are equipped to meet your requirements with utmost professionalism and customer satisfaction.
                  </p>
                )}
              </div>
              <Link to={aboutSection?.button_url || "/about"}>
                <Button variant="outline" className="gap-2">
                  {aboutSection?.button_text || "Learn More"} <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] rounded-[var(--border-radius-lg)] overflow-hidden shadow-lg border border-border"
            >
              <img 
                src={aboutSection?.image_url || "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop"} 
                alt="About Crispy Crunch"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 4. BUSINESS CATEGORIES */}
      <Section className="bg-surface">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {categoriesSection?.title || "Choose Your Requirement"}
            </h2>
            {categoriesSection?.content && (
              <p className="text-text-muted mt-2">{categoriesSection.content}</p>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* B2B Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-background border border-border rounded-[var(--border-radius-lg)] p-8 md:p-12 text-center shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-text-primary mb-4">B2B Bulk Supply</h3>
                <p className="text-text-muted mb-6">
                  Premium makhana supply tailored for wholesalers, distributors, and bulk buyers.
                </p>
                <div className="inline-block px-4 py-2 bg-secondary text-primary font-semibold rounded-full mb-8">
                  Minimum Order: 500 KG
                </div>
              </div>
              <div>
                <Link to="/b2b">
                  <Button variant="primary" className="w-full sm:w-auto">Explore B2B</Button>
                </Link>
              </div>
            </motion.div>

            {/* B2C Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-background border border-border rounded-[var(--border-radius-lg)] p-8 md:p-12 text-center shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-text-primary mb-4">B2C Retail</h3>
                <p className="text-text-muted mb-6">
                  Discover our perfectly packed makhana for your everyday retail purchase needs.
                </p>
                <div className="inline-block px-4 py-2 bg-secondary text-primary font-semibold rounded-full mb-8">
                  Retail Pack: 250g
                </div>
              </div>
              <div>
                <Link to="/b2c">
                  <Button variant="outline" className="w-full sm:w-auto bg-surface">Explore B2C</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 5. MAKHANA GRADES */}
      <Section className="bg-background">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {gradesSection?.title || "Our Makhana Grades"}
            </h2>
            {gradesSection?.content && (
              <p className="text-text-muted mt-2">{gradesSection.content}</p>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {grades.map((grade, idx) => (
              <motion.div 
                key={grade.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group bg-surface border border-border rounded-[var(--border-radius)] overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img 
                    src={grade.image || undefined} 
                    alt={`${grade.name} Grade Makhana`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-text-primary mb-1">{grade.name}</h3>
                  <p className="text-xs text-text-muted">Price available on product page</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. WHY CHOOSE US */}
      <Section className="bg-surface">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {whyUsSection?.title || `Why Choose ${brandConfig.name}?`}
            </h2>
            {whyUsSection?.content && (
              <p className="text-text-muted mt-2">{whyUsSection.content}</p>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <motion.div 
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-background p-6 rounded-[var(--border-radius)] border border-border shadow-sm text-center"
              >
                <div className="inline-flex justify-center items-center w-14 h-14 rounded-full bg-secondary mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{feat.title}</h3>
                <p className="text-text-muted">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. B2B HIGHLIGHT */}
      <Section className="bg-secondary/40 border-y border-border">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                {b2bHighlight?.title || "Looking for Makhana in Bulk?"}
              </h2>
              <p className="text-primary font-bold mb-6">
                {b2bHighlight?.subtitle || "Minimum B2B order: 500 KG"}
              </p>
              {b2bHighlight?.content && (
                <p className="text-text-muted mb-6">{b2bHighlight.content}</p>
              )}
              <Link to={b2bHighlight?.button_url || "/b2b"}>
                <Button variant="primary" size="lg">
                  {b2bHighlight?.button_text || "Get Bulk Quote"}
                </Button>
              </Link>
            </div>
            <div className="hidden md:block w-full max-w-sm">
              <img 
                src={b2bHighlight?.image_url || "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=600&auto=format&fit=crop"} 
                alt="Bulk Makhana" 
                className="w-full h-48 object-cover rounded-[var(--border-radius)] shadow-sm border border-border/50"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. B2C HIGHLIGHT */}
      <Section className="bg-background">
        <Container>
          <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                {b2cHighlight?.title || "Premium Makhana for Everyday Snacking"}
              </h2>
              <p className="text-primary font-bold mb-6">
                {b2cHighlight?.subtitle || "Retail pack: 250g"}
              </p>
              {b2cHighlight?.content && (
                <p className="text-text-muted mb-6">{b2cHighlight.content}</p>
              )}
              <Link to={b2cHighlight?.button_url || "/b2c"}>
                <Button variant="outline" size="lg" className="bg-surface">
                  {b2cHighlight?.button_text || "Explore B2C Products"}
                </Button>
              </Link>
            </div>
            <div className="hidden md:block w-full max-w-sm">
              <img 
                src={b2cHighlight?.image_url || "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=600&auto=format&fit=crop"} 
                alt="Retail Makhana" 
                className="w-full h-48 object-cover rounded-[var(--border-radius)] shadow-sm border border-border/50"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 9. OUR PROMISE */}
      <Section className="bg-surface border-y border-border">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text-primary mb-10">
              {promiseSection?.title || "Our Promise"}
            </h2>
            {promiseSection?.content && (
              <p className="text-text-muted mb-10">{promiseSection.content}</p>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {promises.map((promise, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex flex-col items-center gap-3"
                >
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                  <span className="font-semibold text-text-primary">{promise}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. PRODUCT MEDIA PREVIEW */}
      <Section className="bg-background">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-[var(--border-radius)] overflow-hidden bg-secondary">
                <img 
                  src="https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=400&auto=format&fit=crop" 
                  alt="Product Preview" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 11. FINAL CTA */}
      <Section className="bg-surface border-t border-border text-center">
        <Container>
          <div className="max-w-2xl mx-auto py-8">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              {ctaSection?.title || "Ready to Discover Better Makhana?"}
            </h2>
            {ctaSection?.content && (
              <p className="text-text-muted text-lg mb-8">
                {ctaSection.content}
              </p>
            )}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to={ctaSection?.button_url || "/b2b"} className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full shadow-md">
                  {ctaSection?.button_text || "Explore B2B"}
                </Button>
              </Link>
              <Link to="/b2c" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full bg-background shadow-sm">
                  Explore B2C
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
