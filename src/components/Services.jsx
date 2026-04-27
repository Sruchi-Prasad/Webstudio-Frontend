import { motion } from 'framer-motion';
import { Layout, Palette, Code, BarChart, Smartphone, Globe } from 'lucide-react';

const services = [
  {
    icon: <Layout size={24} />,
    title: 'Business Websites',
    desc: 'Professional multi-page websites for established businesses and agencies.'
  },
  {
    icon: <Palette size={24} />,
    title: 'Portfolio Design',
    desc: 'Stunning visual portfolios for creators, artists, and photographers.'
  },
  {
    icon: <Smartphone size={24} />,
    title: 'Responsive Apps',
    desc: 'Mobile-first web applications with seamless user experience across devices.'
  },
  {
    icon: <Code size={24} />,
    title: 'E-commerce',
    desc: 'Full-featured online stores with secure payments and inventory management.'
  },
  {
    icon: <BarChart size={24} />,
    title: 'Landing Pages',
    desc: 'High-converting single-page sites designed for marketing campaigns.'
  },
  {
    icon: <Globe size={24} />,
    title: 'Personal Branding',
    desc: 'Individual websites that help you build authority in your niche.'
  }
];

const Services = () => {
  return (
    <section id="services" className="section-padding" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Our Expertise</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            We provide end-to-end digital solutions to help your business grow in the modern web.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              style={{ 
                background: 'white', 
                padding: '40px', 
                borderRadius: 'var(--radius)', 
                boxShadow: 'var(--shadow)',
                border: '1px solid var(--border)',
                transition: 'var(--transition)'
              }}
            >
              <div style={{ 
                width: '56px', 
                height: '56px', 
                background: 'rgba(99, 102, 241, 0.1)', 
                color: 'var(--primary)', 
                borderRadius: '12px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
