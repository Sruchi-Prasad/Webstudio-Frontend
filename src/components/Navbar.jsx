import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass-nav" style={{ padding: '16px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', fontWeight: '700' }}>
          <Sparkles color="var(--primary)" size={28} />
          <span>Ihcurs Studio</span>
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', display: 'none' }} className="desktop-menu">
          <Link to="/" style={{ fontWeight: '500' }}>Home</Link>
          <Link to="/templates" style={{ fontWeight: '500' }}>Templates</Link>
          <a href="#services" style={{ fontWeight: '500' }}>Services</a>
          <a href="#pricing" style={{ fontWeight: '500' }}>Pricing</a>
          <Link to="/contact" className="btn btn-primary">Start Project</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ background: 'transparent', display: 'none' }}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ padding: '20px', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/templates" onClick={() => setIsOpen(false)}>Templates</Link>
            <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
            <Link to="/contact" className="btn btn-primary" style={{ justifyContent: 'center' }}>Start Project</Link>
          </div>
        </motion.div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 767px) {
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
