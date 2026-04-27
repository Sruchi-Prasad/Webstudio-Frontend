import Hero from '../components/Hero';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import TemplateCard from '../components/TemplateCard';
import { templates } from '../data/templates';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Show only first 3 templates on home page
  const featuredTemplates = templates.slice(0, 3);

  return (
    <div>
      <Hero />
      <Services />
      
      {/* Featured Templates Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Featured Templates</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
                Explore our hand-crafted templates designed for performance and aesthetics.
              </p>
            </div>
            <Link to="/templates" className="btn btn-outline">
              View All Templates <ArrowRight size={18} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {featuredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      {/* CTA Section */}
      <section className="section-padding" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Ready to launch your project?</h2>
            <p style={{ fontSize: '1.25rem', marginBottom: '40px', opacity: '0.9', maxWidth: '700px', margin: '0 auto 40px' }}>
              Join hundreds of happy clients and get your professional website delivered in record time.
            </p>
            <Link to="/templates" className="btn" style={{ background: 'white', color: 'var(--primary)', padding: '16px 40px', fontSize: '1.1rem', fontWeight: '700' }}>
              Get Started Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
