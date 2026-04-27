import { motion } from 'framer-motion';
import { ArrowRight, Globe, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="section-padding" style={{ overflow: 'hidden', position: 'relative', background: 'radial-gradient(circle at top right, #e0e7ff 0%, transparent 40%), radial-gradient(circle at bottom left, #ecfdf5 0%, transparent 40%)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'white', borderRadius: '100px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)', marginBottom: '24px', fontSize: '0.875rem', fontWeight: '500', color: 'var(--primary)' }}>
              <Zap size={16} fill="var(--primary)" />
              <span>Get your website in 48 hours</span>
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: '1.1', marginBottom: '24px', color: 'var(--text-main)' }}>
              We build <span style={{ color: 'var(--primary)' }}>premium</span> digital experiences for startups.
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '540px' }}>
              From minimal portfolios to complex e-commerce solutions, we create websites that convert visitors into customers.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <Link to="/templates" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
                View Templates <ArrowRight size={20} />
              </Link>
              <a href="#services" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
                Our Services
              </a>
            </div>
            
            <div style={{ display: 'flex', gap: '32px', marginTop: '60px' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>150+</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Projects Done</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>99%</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Client Satisfaction</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>48h</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Avg. Delivery</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative' }}
          >
            <div style={{ background: 'white', padding: '12px', borderRadius: '24px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', position: 'relative', zIndex: '2' }}>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Web Studio" 
                style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block' }} 
              />
            </div>
            {/* Decorative elements */}
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'var(--primary)', opacity: '0.1', borderRadius: '50%', zIndex: '1' }}></div>
            <div style={{ position: 'absolute', bottom: '-40px', left: '20px', padding: '20px', background: 'white', borderRadius: '16px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)', zIndex: '3', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--secondary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <Shield size={20} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500' }}>SECURE & FAST</p>
                <p style={{ fontWeight: '600' }}>ISO Certified Studio</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
