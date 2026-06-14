import { useState } from 'react';
import { Instagram, Phone, Facebook } from 'lucide-react';

const quickLinks = ['Shop All', "Men's Collection", "Women's Collection", "Kids' Collection", 'About Us', 'Size Guide', 'Shipping Info', 'Contact'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer style={{ backgroundColor: 'var(--soft-linen)' }}>
      <div className="max-w-[1280px] mx-auto px-8 pt-16 pb-8">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-semibold text-[1.25rem] tracking-[0.05em]" style={{ color: 'var(--dark-espresso)' }}>
              Al-Kotni
            </h3>
            <p className="font-body text-[0.8125rem] mt-1 tracking-[0.05em]" style={{ color: 'var(--golden-wheat)' }}>
              Handwoven comfort since 1987
            </p>
            <p className="font-body text-[0.9375rem] mt-4 leading-[1.7]" style={{ color: 'var(--muted-espresso)' }}>
              Premium cotton clothing crafted with love for the whole family. Experience the comfort of natural fibers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-medium text-[0.75rem] uppercase tracking-[0.15em] mb-4" style={{ color: 'var(--golden-wheat)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <span className="font-body text-[0.875rem] cursor-pointer transition-colors duration-200 hover:text-golden-wheat" style={{ color: 'var(--muted-espresso)' }}>
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-body font-semibold text-[1rem] mb-1" style={{ color: 'var(--dark-espresso)' }}>
              Stay in the Cotton Loop
            </h4>
            <p className="font-body text-[0.8125rem] mb-4" style={{ color: 'var(--muted-espresso)' }}>
              New collections, exclusive offers, and cotton care tips.
            </p>
            {subscribed ? (
              <p className="font-body text-[0.9375rem]" style={{ color: 'var(--golden-wheat)' }}>
                Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 rounded-pill px-5 py-[10px] font-body text-[0.875rem] outline-none transition-all duration-200 focus:border-golden-wheat"
                  style={{
                    background: 'var(--cotton-white)',
                    border: '1px solid var(--light-mocha)',
                    color: 'var(--dark-espresso)',
                  }}
                />
                <button type="submit" className="btn-primary text-[0.8125rem] py-[10px] px-6 whitespace-nowrap">
                  Subscribe
                </button>
              </form>
            )}
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Phone, label: 'WhatsApp' },
                { Icon: Facebook, label: 'Facebook' },
              ].map(({ Icon, label }) => (
                <span
                  key={label}
                  className="cursor-pointer transition-colors duration-200"
                  style={{ color: 'var(--muted-espresso)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--golden-wheat)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--muted-espresso)'; }}
                  aria-label={label}
                >
                  <Icon size={24} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--light-mocha)' }}
        >
          <span className="font-mono text-[0.75rem]" style={{ color: 'var(--muted-espresso)' }}>
            &copy; 2026 Al-Kotni Cotton. All rights reserved.
          </span>
          <div className="flex gap-4">
            <span className="font-mono text-[0.75rem] cursor-pointer transition-colors duration-200 hover:text-golden-wheat" style={{ color: 'var(--muted-espresso)' }}>
              Privacy Policy
            </span>
            <span className="font-mono text-[0.75rem] cursor-pointer transition-colors duration-200 hover:text-golden-wheat" style={{ color: 'var(--muted-espresso)' }}>
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
