import React from 'react';
import styles from './Certifications.module.css';

const credentials = [
  {
    kind: 'Degree',
    title: 'B.Com Accounting',
    issuer: 'Cooperative University of Kenya',
    date: 'December 2025',
    description: '',
  },
  {
    kind: 'Certificate',
    title: 'Canva 101 Training',
    issuer: 'The Human Capital Program',
    date: 'May 2025',
    description: 'Professional training in graphic design fundamentals using Canva for business communication and marketing materials.',
  },
  {
    kind: 'Certificate',
    title: 'CS50: Introduction to Computer Science',
    issuer: 'HarvardX (edX)',
    date: 'February 2025',
    description: 'Comprehensive introduction to computer science and programming, covering algorithms, data structures, web development, and more.',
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
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-grid">
          <header className="section-head reveal">
            <p className="eyebrow">Credentials</p>
            <h2 className="section-title">Education, certifications and competencies.</h2>
          </header>

          <div>
            <ol className={styles.list}>
              {credentials.map((item) => (
                <li key={item.title} className={`${styles.item} reveal`}>
                  <div className={styles.meta}>
                    <span className={styles.date}>{item.date}</span>
                    <span className={`tag ${item.kind === 'Degree' ? 'tag-accent' : ''}`}>{item.kind}</span>
                  </div>
                  <div>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.issuer}>{item.issuer}</p>
                    {item.description && <p className={styles.description}>{item.description}</p>}
                  </div>
                </li>
              ))}
            </ol>

            <div className={`${styles.competencies} reveal`}>
              <h3 className="eyebrow">Core competencies</h3>
              <ul className={styles.competencyList}>
                {competencies.map((comp) => (
                  <li key={comp}>{comp}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
