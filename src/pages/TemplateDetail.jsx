import { useParams, Link } from 'react-router-dom';
import { templates } from '../data/templates';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, ShoppingCart, CheckCircle2 } from 'lucide-react';

const TemplateDetail = () => {
  const { id } = useParams();
  const template = templates.find(t => t.id === parseInt(id));

  if (!template) return (
    <div className="section-padding container" style={{ textAlign: 'center' }}>
      <h2>Template not found</h2>
      <Link to="/templates" className="btn btn-primary" style={{ marginTop: '20px' }}>Back to Templates</Link>
    </div>
  );

  return (
    <div className="section-padding">
      <div className="container">
        <Link to="/templates" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginBottom: '32px' }}>
          <ArrowLeft size={18} /> Back to All Templates
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', marginBottom: '80px' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{template.title}</h1>
            <div style={{ display: 'inline-block', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '100px', fontSize: '0.875rem', fontWeight: '600', marginBottom: '24px' }}>
              {template.category}
            </div>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '32px' }}>
              {template.desc} This template is designed with conversion in mind, featuring high-quality components and a fully responsive layout.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} color="var(--secondary)" />
                <span>Fully Responsive Design</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} color="var(--secondary)" />
                <span>SEO Optimized Structure</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} color="var(--secondary)" />
                <span>High performance & Fast Loading</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" style={{ padding: '16px 32px' }}>
                <ShoppingCart size={20} /> Order This Website ({template.price})
              </button>
              <button className="btn btn-outline" style={{ padding: '16px 32px' }}>
                Live Demo <ExternalLink size={20} />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}
          >
            <img src={template.image} alt={template.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
          </motion.div>
        </div>

        {/* Section Previews */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '80px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>Section Previews</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
            {/* Header Preview */}
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ marginBottom: '20px', fontSize: '1.25rem', color: 'var(--text-muted)' }}>Header Section</h3>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
                <img src={template.preview.header} alt="Header Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Body Preview */}
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ marginBottom: '20px', fontSize: '1.25rem', color: 'var(--text-muted)' }}>Main Content Section</h3>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
                <img src={template.preview.body} alt="Body Preview" style={{ width: '100%', maxHeight: '600px', objectFit: 'cover' }} />
              </div>
            </div>

            {/* Footer Preview */}
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ marginBottom: '20px', fontSize: '1.25rem', color: 'var(--text-muted)' }}>Footer Section</h3>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
                <img src={template.preview.footer} alt="Footer Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TemplateDetail;
