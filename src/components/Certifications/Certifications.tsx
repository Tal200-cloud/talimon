import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import styles from './Certifications.module.css';

const certifications = [
  {
    title: 'CS50: Introduction to Computer Science',
    issuer: 'HarvardX (edX)',
    date: 'February 2025',
    description: 'Comprehensive introduction to computer science and programming, covering algorithms, data structures, web development, and more.',
    badge: '🎓',
    color: 'blue',
  },
  {
    title: 'Canva 101 Training',
    issuer: 'The Human Capital Program',
    date: 'May 2025',
    description: 'Professional training in graphic design fundamentals using Canva for business communication and marketing materials.',
    badge: '🎨',
    color: 'pink',
  },
];

const competencies = [
  'Problem-Solving & Critical Thinking',
  'System Design',
  'Cross-functional Collaboration',
  'Adaptability & Change Management',
  'Time Management',
];

const Certifications = () => {
  return (
    <section id="certifications" className={styles.certifications}>
      <div className="container">
        <h2 className="section-title slide-up">Certifications & Competencies</h2>

        <div className={styles.certsGrid}>
          {certifications.map((cert, index) => (
            <div key={index} className={`${styles.certCard} fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className={styles.certBadgeWrapper}>
                <span className={styles.certEmoji}>{cert.badge}</span>
              </div>
              <div className={styles.certBody}>
                <div className={styles.certHeader}>
                  <Award size={18} className={styles.certIcon} />
                  <span className={styles.certDate}>{cert.date}</span>
                </div>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.certIssuer}>{cert.issuer}</p>
                <p className={styles.certDescription}>{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.competenciesSection} slide-up`}>
          <h3 className={styles.competenciesTitle}>Core Competencies</h3>
          <div className={styles.competenciesGrid}>
            {competencies.map((comp, index) => (
              <div key={index} className={styles.competencyChip}>
                <span className={styles.chipDot} />
                {comp}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
