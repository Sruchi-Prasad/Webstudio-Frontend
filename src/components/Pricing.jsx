import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Basic',
    price: '₹999',
    desc: 'Perfect for individuals and small blogs.',
    features: ['1 Page Website', 'Standard Templates', 'Responsive Design', 'Basic SEO', '48h Delivery'],
    highlight: false
  },
  {
    name: 'Standard',
    price: '₹2,999',
    desc: 'Best for small businesses and agencies.',
    features: ['5 Pages Website', 'Custom UI Design', 'Advanced SEO', 'Contact Form Integration', 'Speed Optimization', 'Priority Support'],
    highlight: true
  },
  {
    name: 'Premium',
    price: '₹6,999',
    desc: 'Full-stack solutions for big projects.',
    features: ['Unlimited Pages', 'E-commerce Ready', 'Custom Backend / CMS', 'Payment Gateway', 'Cloud Hosting Setup', '24/7 Dedicated Support'],
    highlight: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Simple, Transparent Pricing</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Choose the plan that fits your business needs. No hidden fees, just pure quality.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ 
                background: plan.highlight ? 'white' : 'var(--surface)', 
                padding: '48px', 
                borderRadius: '24px', 
                border: plan.highlight ? '2px solid var(--primary)' : '1px solid var(--border)',
                position: 'relative',
                boxShadow: plan.highlight ? 'var(--shadow-lg)' : 'none'
              }}
            >
              {plan.highlight && (
                <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', padding: '4px 16px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: '700' }}>
                  MOST POPULAR
                </div>
              )}
              
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{plan.name}</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: '700' }}>{plan.price}</span>
                <span style={{ color: 'var(--text-muted)' }}>/project</span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.875rem' }}>{plan.desc}</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem' }}>
                    <div style={{ color: 'var(--secondary)', display: 'flex' }}><Check size={18} /></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', justifyContent: 'center' }}>
                Get Started <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
