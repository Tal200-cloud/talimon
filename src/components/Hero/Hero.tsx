'use client';

import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Download } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import styles from './Hero.module.css';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const roles = ['Full-Stack Engineer', 'SaaS Builder', 'Accountant & Dev'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypSpeed] = useState(150);

  useEffect(() => {
    const fullText = roles[roleIndex];
    const handleTyping = () => {
      setDisplayText(prev => {
        if (isDeleting) {
          if (prev === '') {
            setIsDeleting(false);
            setRoleIndex(i => (i + 1) % roles.length);
            return '';
          }
          return prev.slice(0, -1);
        } else {
          if (prev === fullText) {
            setTimeout(() => setIsDeleting(true), 2200);
            return prev;
          }
          return fullText.slice(0, prev.length + 1);
        }
      });
      setTypSpeed(isDeleting ? 80 : 140);
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, typingSpeed, roleIndex]);

  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className="fade-left">
            <p className={styles.heroGreeting}>Hello, I'm</p>
            <h1 className={styles.heroTitle}>Mwakesi Osimel</h1>
            <h2 className={styles.heroSubtitle}>
              <span className={styles.typing}>{displayText}<span className={styles.cursor}>|</span></span>
            </h2>
            <p className={styles.heroDescription}>
              Results-driven engineer with a unique foundation in commerce &amp; accounting,
              specialising in scalable SaaS products, telemedicine platforms, ERP systems,
              and financial software that actually moves the business.
            </p>

            <div className={styles.heroButtons}>
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a
                href="/osimel talimon.pdf"
                download
                className={`btn btn-secondary ${styles.downloadBtn}`}
              >
                <Download size={18} /> Download CV
              </a>
            </div>

            <div className={styles.heroSocials}>
              <a href="https://www.linkedin.com/in/talimon-mwakesi-a52b01337" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/Tal200-cloud" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.socialLink}>
                <Github size={20} />
              </a>
              <a href="https://wa.me/qr/7MADDXZXMDE7J1" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={styles.socialLink}>
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="fade-right">
          <div className={styles.imageWrapper}>
            <img src="/professionalimage.jpeg" alt="Osimel Mwakesi Talimon" className={styles.heroImage} />
            <div className={styles.imageBadge}>
              <span>📍 Nairobi, Kenya</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
