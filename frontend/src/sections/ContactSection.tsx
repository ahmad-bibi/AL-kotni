import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  { Icon: MapPin, label: 'Visit Us', value: '124 Cotton Lane, Old Town District,\nCairo, Egypt' },
  { Icon: Phone, label: 'Call Us', value: '+20 2 1234 5678' },
  { Icon: Mail, label: 'Email Us', value: 'hello@alkotni.com' },
  { Icon: Clock, label: 'Hours', value: 'Mon–Sat: 9:00 AM – 8:00 PM\nSun: 10:00 AM – 6:00 PM' },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: 'General Inquiry', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(section.querySelector('.contact-form'), {
        opacity: 0, x: -30, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
      });
      gsap.from(section.querySelector('.contact-info'), {
        opacity: 0, x: 30, duration: 0.7, delay: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
      });
      gsap.from(section.querySelectorAll('.contact-detail'), {
        opacity: 0, y: 20, duration: 0.5, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none none' },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    background: 'var(--cotton-white)',
    border: '1px solid var(--light-mocha)',
    borderRadius: '12px',
    padding: '14px 18px',
    color: 'var(--dark-espresso)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.9375rem',
    outline: 'none',
    width: '100%',
    transition: 'border-color 200ms ease, box-shadow 200ms ease',
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-28"
      style={{ backgroundColor: 'var(--soft-linen)' }}
    >
      <div
        className="max-w-[1280px] mx-auto rounded-3xl p-8 md:p-16"
        style={{ backgroundColor: 'var(--cotton-white)' }}
      >
        <SectionHeading eyebrow="Get in Touch" title="We'd Love to Hear from You" align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mt-8">
          {/* Contact Form */}
          <div className="contact-form">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'rgba(212, 168, 83, 0.1)' }}
                >
                  <Mail size={28} style={{ color: 'var(--golden-wheat)' }} />
                </div>
                <h3 className="font-heading font-medium text-[1.5rem]" style={{ color: 'var(--dark-espresso)' }}>
                  Message Sent!
                </h3>
                <p className="font-body text-[0.9375rem] mt-2" style={{ color: 'var(--muted-espresso)' }}>
                  Thank you for reaching out. We&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body font-medium text-[0.8125rem] block mb-1.5" style={{ color: 'var(--muted-espresso)' }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--golden-wheat)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212, 168, 83, 0.15)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--light-mocha)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>
                  <div>
                    <label className="font-body font-medium text-[0.8125rem] block mb-1.5" style={{ color: 'var(--muted-espresso)' }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--golden-wheat)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212, 168, 83, 0.15)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--light-mocha)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body font-medium text-[0.8125rem] block mb-1.5" style={{ color: 'var(--muted-espresso)' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--golden-wheat)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212, 168, 83, 0.15)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--light-mocha)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>
                  <div>
                    <label className="font-body font-medium text-[0.8125rem] block mb-1.5" style={{ color: 'var(--muted-espresso)' }}>
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--golden-wheat)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212, 168, 83, 0.15)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--light-mocha)'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      <option>General Inquiry</option>
                      <option>Order Question</option>
                      <option>Custom Request</option>
                      <option>Feedback</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="font-body font-medium text-[0.8125rem] block mb-1.5" style={{ color: 'var(--muted-espresso)' }}>
                    Message *
                  </label>
                  <textarea
                    required
                    placeholder="Tell us how we can help..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, minHeight: '140px', resize: 'vertical' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--golden-wheat)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212, 168, 83, 0.15)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--light-mocha)'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Store Information */}
          <div className="contact-info">
            <img
              src="/assets/store-img.jpg"
              alt="Al-Kotni Cotton Storefront"
              className="w-full rounded-2xl object-cover"
              style={{ aspectRatio: '16/9', boxShadow: '0 8px 32px rgba(44, 24, 16, 0.08)' }}
            />

            <div className="mt-8 space-y-6">
              {contactInfo.map(({ Icon, label, value }) => (
                <div key={label} className="contact-detail flex items-start gap-4">
                  <div style={{ color: 'var(--golden-wheat)', marginTop: '2px' }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <span
                      className="font-body font-medium text-[0.6875rem] uppercase tracking-[0.1em] block"
                      style={{ color: 'var(--muted-espresso)' }}
                    >
                      {label}
                    </span>
                    <span
                      className="font-body text-[0.9375rem] leading-[1.6] block mt-0.5 whitespace-pre-line"
                      style={{ color: 'var(--dark-espresso)' }}
                    >
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-8">
              {[Instagram, Phone, Facebook].map((Icon, i) => (
                <span
                  key={i}
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
                  style={{
                    border: '1px solid var(--light-mocha)',
                    color: 'var(--muted-espresso)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = 'var(--golden-wheat)';
                    el.style.color = 'var(--golden-wheat)';
                    el.style.background = 'rgba(212, 168, 83, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = 'var(--light-mocha)';
                    el.style.color = 'var(--muted-espresso)';
                    el.style.background = 'transparent';
                  }}
                >
                  <Icon size={16} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
