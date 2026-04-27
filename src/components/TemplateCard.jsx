import { motion } from 'framer-motion';
import { ExternalLink, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const TemplateCard = ({ template }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      style={{ 
        background: 'white', 
        borderRadius: 'var(--radius)', 
        overflow: 'hidden', 
        boxShadow: 'var(--shadow)',
        border: '1px solid var(--border)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
        <img 
          src={template.image} 
          alt={template.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--primary)', color: 'white', padding: '4px 12px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: '600' }}>
          {template.category}
        </div>
      </div>
      
      <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{template.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '20px', flexGrow: 1 }}>
          {template.desc}
        </p>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to={`/template/${template.id}`} className="btn btn-primary" style={{ flexGrow: 1, justifyContent: 'center', fontSize: '0.875rem' }}>
            <ExternalLink size={16} /> Details
          </Link>
          <button className="btn btn-outline" style={{ padding: '12px' }}>
            <Info size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TemplateCard;
