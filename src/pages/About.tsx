import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Layers, Scale, Heart, ShieldCheck, Eye, Truck, Smile } from 'lucide-react';
import { Container } from '../components/Container';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { brandConfig } from '../config/brand';

const approaches = [
  { 
    title: "Careful Selection", 
    desc: "We focus on selecting makhana suitable for consistent quality and presentation.", 
    icon: <Search className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Grading", 
    desc: "Different makhana grades are offered to meet different customer requirements.", 
    icon: <Layers className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Consistency", 
    desc: "We aim to maintain consistent product standards across customer requirements.", 
    icon: <Scale className="w-8 h-8 text-primary" /> 
  },
  { 
    title: "Customer Focus", 
    desc: "We focus on responsive and professional customer service.", 
    icon: <Heart className="w-8 h-8 text-primary" /> 
  },
];

const values = [
  { 
    title: "Quality", 
    desc: "We value product quality and consistency.", 
    icon: <ShieldCheck className="w-6 h-6 text-primary" /> 
  },
  { 
    title: "Transparency", 
    desc: "We aim to communicate clearly with our customers.", 
    icon: <Eye className="w-6 h-6 text-primary" /> 
  },
  { 
    title: "Reliability", 
    desc: "We focus on dependable service and supply.", 
    icon: <Truck className="w-6 h-6 text-primary" /> 
  },
  { 
    title: "Customer Satisfaction", 
    desc: "We value long-term customer relationships.", 
    icon: <Smile className="w-6 h-6 text-primary" /> 
  },
];

import { useWebsiteContent } from '../hooks/useWebsiteContent';

export default function About() {
  const { getSection } = useWebsiteContent('about');
  const heroSection = getSection('about_hero');
  const storySection = getSection('about_story');
  const journeySection = getSection('about_journey');
  const processSection = getSection('about_process');
  const qualitySection = getSection('about_quality');
  const approachSection = getSection('about_approach');
  const missionSection = getSection('about_mission');
  const valuesSection = getSection('about_values');
  const enterpriseSection = getSection('about_enterprise');
  const visualsSection = getSection('about_visuals');

  return (
    <div className="flex flex-col flex-1">
      {/* 2. ABOUT HERO */}
      <Section className="bg-surface relative pt-16 md:pt-24 pb-16 text-center border-b border-border">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight">
              {heroSection?.title || `About ${brandConfig.name}`}
            </h1>
            <p className="text-xl text-primary font-semibold tracking-wide">
              {heroSection?.subtitle || brandConfig.company}
            </p>
            <p className="text-lg text-text-muted leading-relaxed max-w-2xl mx-auto mb-10">
              {heroSection?.content || `${brandConfig.name} is a premium makhana brand focused on providing quality makhana for retail customers and bulk buyers.`}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10"
          >
            <div className="aspect-[21/9] rounded-[var(--border-radius-lg)] overflow-hidden shadow-lg border border-border">
              <img 
                src={heroSection?.image_url || "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=1600&auto=format&fit=crop"} 
                alt={`${brandConfig.name} Hero`} 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* 3. OUR STORY */}
      <Section className="bg-background">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
                {storySection?.title || "Our Story"}
              </h2>
              <div className="space-y-4 text-text-muted text-lg leading-relaxed">
                <p>
                  {storySection?.content || `${brandConfig.name} was created with a clear focus on bringing quality makhana to customers through reliable service and consistent product standards.`}
                </p>
                {!storySection?.content && (
                  <p>
                    We understand the importance of quality in the food industry. From our initial sourcing relationships to our final packaging processes, our priority is to maintain an unbroken chain of excellence. We cater to the diverse needs of both individuals looking for a healthy lifestyle choice and businesses requiring a dependable supply chain.
                  </p>
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-square md:aspect-[4/5] rounded-[var(--border-radius-lg)] overflow-hidden shadow-md border border-border"
            >
              <img 
                src="https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=800&auto=format&fit=crop" 
                alt="Our Story" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 4. WHAT WE DO */}
      <Section className="bg-surface">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {processSection?.title || "What We Do"}
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              {processSection?.content || `${brandConfig.name} serves two primary customer segments with tailored solutions.`}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-background border border-border rounded-[var(--border-radius-lg)] p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full text-center"
            >
              <h3 className="text-2xl font-bold text-text-primary mb-4">B2B Bulk Supply</h3>
              <p className="text-text-muted mb-6 flex-1">
                For businesses, wholesalers, and bulk buyers looking for makhana in larger quantities with a dependable supply chain.
              </p>
              <div className="inline-block px-4 py-2 bg-secondary text-primary font-semibold rounded-full mb-8 mx-auto">
                Minimum Order: 500 KG
              </div>
              <Link to="/b2b">
                <Button variant="primary" className="w-full sm:w-auto">Explore B2B</Button>
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-background border border-border rounded-[var(--border-radius-lg)] p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full text-center"
            >
              <h3 className="text-2xl font-bold text-text-primary mb-4">B2C Retail</h3>
              <p className="text-text-muted mb-6 flex-1">
                For customers looking for premium makhana in convenient, consumer-ready retail quantities for everyday snacking.
              </p>
              <div className="inline-block px-4 py-2 bg-secondary text-primary font-semibold rounded-full mb-8 mx-auto">
                Retail Pack: 250g
              </div>
              <Link to="/b2c">
                <Button variant="outline" className="w-full sm:w-auto bg-surface">Explore B2C</Button>
              </Link>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* 5. OUR APPROACH TO QUALITY */}
      <Section className="bg-background">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {approachSection?.title || "Our Approach to Quality"}
            </h2>
            {approachSection?.content && (
              <p className="text-text-muted mt-2">{approachSection.content}</p>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approaches.map((item, idx) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-surface p-6 rounded-[var(--border-radius)] border border-border shadow-sm text-center"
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

      {/* 6. OUR MISSION */}
      <Section className="bg-secondary/40 border-y border-border">
        <Container>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              {missionSection?.title || "Our Mission"}
            </h2>
            <p className="text-xl md:text-2xl text-text-primary font-medium leading-relaxed italic">
              "{missionSection?.content || "To provide quality makhana with reliable service and consistency for both retail and bulk customers."}"
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* 7. OUR VALUES */}
      <Section className="bg-surface">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {valuesSection?.title || "Our Values"}
            </h2>
            {valuesSection?.content && (
              <p className="text-text-muted mt-2">{valuesSection.content}</p>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <motion.div 
                key={val.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-background p-6 rounded-[var(--border-radius)] border border-border shadow-sm flex flex-col items-center text-center"
              >
                <div className="mb-4">
                  {val.icon}
                </div>
                <h3 className="font-bold text-text-primary mb-2">{val.title}</h3>
                <p className="text-text-muted text-sm">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. JHA ENTERPRISE */}
      <Section className="bg-background">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto bg-surface border border-border rounded-[var(--border-radius-lg)] p-8 md:p-12 shadow-sm text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              {enterpriseSection?.title || "By Jha Enterprise"}
            </h2>
            <p className="text-text-muted text-lg mb-8 max-w-2xl mx-auto">
              {enterpriseSection?.content || `${brandConfig.name} proudly operates under Jha Enterprise. We manage our operations with professionalism and a commitment to customer service.`}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-text-primary">
              <div className="flex flex-col items-center">
                <span className="text-xs text-text-muted uppercase tracking-wider mb-1">Email</span>
                <span className="font-medium">{brandConfig.contact.email}</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-border"></div>
              <div className="flex flex-col items-center">
                <span className="text-xs text-text-muted uppercase tracking-wider mb-1">Phone</span>
                <span className="font-medium">{brandConfig.contact.phone}</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-border"></div>
              <div className="flex flex-col items-center">
                <span className="text-xs text-text-muted uppercase tracking-wider mb-1">Location</span>
                <span className="font-medium text-center">{brandConfig.contact.location}</span>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* 9. VISUAL SECTION */}
      <Section className="bg-surface">
        <Container>
          {visualsSection?.title && (
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary">{visualsSection.title}</h2>
              {visualsSection.content && <p className="text-text-muted mt-2">{visualsSection.content}</p>}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 aspect-[4/3] md:aspect-auto rounded-[var(--border-radius)] overflow-hidden shadow-sm"
            >
              <img 
                src={visualsSection?.image_url || "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=1200&auto=format&fit=crop"} 
                alt="Premium Makhana Visual" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="aspect-square md:aspect-auto rounded-[var(--border-radius)] overflow-hidden shadow-sm h-full"
              >
                <img 
                  src="https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=600&auto=format&fit=crop" 
                  alt="Makhana Source" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="aspect-square md:aspect-auto rounded-[var(--border-radius)] overflow-hidden shadow-sm h-full"
              >
                <img 
                  src="https://images.unsplash.com/photo-1615486171448-646e3d2427f7?q=80&w=600&auto=format&fit=crop" 
                  alt="Makhana Quality" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. FINAL CTA */}
      <Section className="bg-background border-t border-border text-center">
        <Container>
          <div className="max-w-2xl mx-auto py-8">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Looking for Premium Makhana?</h2>
            <p className="text-text-muted text-lg mb-8">
              Explore our B2B bulk supply or B2C retail options to find the perfect fit for your needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/b2b" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full shadow-md">Explore B2B</Button>
              </Link>
              <Link to="/b2c" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full bg-surface shadow-sm">Explore B2C</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

