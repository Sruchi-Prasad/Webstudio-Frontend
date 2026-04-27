import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, Globe, MessageCircle, Share2, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--text-main)', color: 'white', padding: '80px 0 40px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', marginBottom: '60px' }}>

          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.5rem', fontWeight: '700', marginBottom: '16px' }}>
              <Sparkles color="#10b981" size={28} />
              <span>Ihcurs Studio</span>
            </div>
            <p style={{ color: '#94a3b8', marginBottom: '24px', fontSize: '0.9rem', lineHeight: '1.7' }}>
              Get your premium website in 48 hours. Fast, affordable, and built for startups, creators, and modern businesses.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" title="Twitter" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
                <Share2 size={18} />
              </a>
              <a href="#" title="Instagram" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
                <Heart size={18} />
              </a>
              <a href="#" title="LinkedIn" style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '20px', color: 'white' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/templates', label: 'Templates' },
                { to: '/#services', label: 'Services' },
                { to: '/#pricing', label: 'Pricing' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <Link key={label} to={to} style={{ color: '#94a3b8', fontSize: '0.9rem' }}
                  onMouseOver={e => e.currentTarget.style.color = '#6366f1'}
                  onMouseOut={e => e.currentTarget.style.color = '#94a3b8'}
                >{label}</Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '20px', color: 'white' }}>Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#94a3b8', fontSize: '0.9rem' }}>
              <span>Business Websites</span>
              <span>Portfolio Websites</span>
              <span>E-commerce Solutions</span>
              <span>Landing Pages</span>
              <span>Personal Branding</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '20px', color: 'white' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <a href="mailto:hello@ihcurs.com" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8', fontSize: '0.9rem' }}>
                <Mail size={16} color="#6366f1" /> hello@ihcurs.com
              </a>
              <a href="tel:+1234567890" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8', fontSize: '0.9rem' }}>
                <Phone size={16} color="#6366f1" /> +1 (234) 567-890
              </a>
              <a href="https://wa.me/1234567890" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8', fontSize: '0.9rem' }}>
                <MessageCircle size={16} color="#10b981" /> WhatsApp Us
              </a>
            </div>
            <div style={{ marginTop: '24px', padding: '16px', background: '#6366f1', borderRadius: '12px', textAlign: 'center' }}>
              <p style={{ fontSize: '0.8rem', marginBottom: '8px', opacity: 0.9 }}>Start your project today</p>
              <Link to="/contact" style={{ color: 'white', fontWeight: '700', fontSize: '0.9rem' }}>Get a Free Quote →</Link>
            </div>
          </div>

        </div>

        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', color: '#475569', fontSize: '0.875rem' }}>
          <p>© {new Date().getFullYear()} Ihcurs Studio. All rights reserved.</p>
          <p>Built with ❤️ by Ihcurs Studio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
