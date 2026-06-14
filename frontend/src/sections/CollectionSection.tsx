// src/sections/CollectionSection.tsx
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import { products } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Men', 'Women', 'Kids'];

export default function CollectionSection() {
  // تحديد الخيار الافتراضي هنا - يمكن تغييره إلى 'All' أو أي فئة أخرى
  const [activeTab, setActiveTab] = useState('All');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // تصفية المنتجات حسب الفئة المحددة
  const filteredProducts = activeTab === 'All'
    ? products
    : products.filter((p) => p.category === activeTab);

  const handleTabChange = (tab: string) => {
    if (tab === activeTab || isTransitioning) return;
    setIsTransitioning(true);

    const grid = gridRef.current;
    if (grid && !isInitialLoad) {
      gsap.to(grid.children, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        stagger: 0.02,
        onComplete: () => {
          setActiveTab(tab);
        },
      });
    } else {
      setActiveTab(tab);
    }
  };

  // تأثير الانتقال عند تغيير التبويب (بعد التحميل الأول)
  useEffect(() => {
    if (isInitialLoad) {
      setIsInitialLoad(false);
      return;
    }
    
    if (!isTransitioning) return;
    
    const grid = gridRef.current;
    if (!grid) {
      setIsTransitioning(false);
      return;
    }

    const timer = setTimeout(() => {
      gsap.fromTo(
        grid.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          onComplete: () => setIsTransitioning(false),
        }
      );
    }, 50);

    return () => clearTimeout(timer);
  }, [activeTab, isTransitioning, isInitialLoad]);

  // تأثير الظهور الأولي عند تحميل الصفحة
  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    // تأكد من أن عناصر الشبكة مرئية من البداية
    gsap.set(grid.children, { opacity: 0, y: 30 });

    const ctx = gsap.context(() => {
      gsap.to(grid.children, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []); // يعمل مرة واحدة عند التحميل

  // إذا لم تكن هناك منتجات، عرض رسالة
  if (filteredProducts.length === 0) {
    return (
      <section id="collection" ref={sectionRef} className="py-20 md:py-28" style={{ backgroundColor: 'var(--cotton-white)' }}>
        <div className="max-w-[1280px] mx-auto px-8 text-center">
          <SectionHeading eyebrow="Our Collection" title="Cotton Crafted for Every Moment" />
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleTabChange(cat)}
                className="font-body font-medium text-[0.8125rem] uppercase tracking-[0.1em] rounded-full px-6 py-2 transition-all duration-200"
                style={{
                  background: activeTab === cat ? 'var(--golden-wheat)' : 'transparent',
                  color: activeTab === cat ? 'var(--cotton-white)' : 'var(--muted-espresso)',
                  border: activeTab === cat ? 'none' : '1px solid var(--light-mocha)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-[#8B7355] py-12">No products available in this category.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="py-20 md:py-28"
      style={{ backgroundColor: 'var(--cotton-white)' }}
    >
      <div className="max-w-[1280px] mx-auto px-8">
        <SectionHeading eyebrow="Our Collection" title="Cotton Crafted for Every Moment" />

        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleTabChange(cat)}
              className="font-body font-medium text-[0.8125rem] uppercase tracking-[0.1em] rounded-full px-6 py-2 transition-all duration-200"
              style={{
                background: activeTab === cat ? 'var(--golden-wheat)' : 'transparent',
                color: activeTab === cat ? 'var(--cotton-white)' : 'var(--muted-espresso)',
                border: activeTab === cat ? 'none' : '1px solid var(--light-mocha)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}