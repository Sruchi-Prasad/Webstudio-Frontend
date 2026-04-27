import { useState } from 'react';
import TemplateCard from '../components/TemplateCard';
import { templates } from '../data/templates';
import { motion } from 'framer-motion';

const categories = ["All", "Business", "Portfolio", "E-commerce", "Blog"];

const Templates = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTemplates = activeCategory === "All" 
    ? templates 
    : templates.filter(t => t.category === activeCategory);

  return (
    <div className="section-padding" style={{ minHeight: '80vh' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Our Templates</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Choose from our premium collection of pre-designed websites. Each template is fully customizable to fit your brand.
          </p>
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '48px', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '8px 24px', borderRadius: '100px' }}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}
        >
          {filteredTemplates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </motion.div>
        
        {filteredTemplates.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            <p>No templates found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Templates;
