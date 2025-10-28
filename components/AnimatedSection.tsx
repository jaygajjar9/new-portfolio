import React, { useEffect, useRef, useState } from 'react';

const AnimatedSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
  animationType?: 'fade-up' | 'zoom-in';
}> = ({ children, className, id, animationType = 'fade-up' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`${className || ''} scroll-animate ${animationType} ${isVisible ? 'visible' : ''}`}
    >
      {children}
    </section>
  );
};

export default AnimatedSection;