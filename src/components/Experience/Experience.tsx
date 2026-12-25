import React from 'react';
import styles from './Experience.module.css';

const experiences = [
  {
    title: 'Software Engineer',
    company: 'Yada Innovations',
    location: 'Nairobi, Kenya',
    date: 'June 2025 – July 2026',
    type: 'Engineering',
    points: [
      'Architected and developed a comprehensive telemedicine application utilising a FastAPI backend, PostgreSQL, and Redis, featuring a PWA-enabled React Vite web frontend and a React Native mobile application, fully containerised using Docker.',
      'Architected and developed comprehensive SaaS products, notably e-commerce platforms and custom property management software.',
      'Built a comprehensive presentation application using .NET Framework, WPF, SQLite, and LiteDB; engineered to manage and display songs, scripture, announcements, PowerPoint presentations, and media (pictures, videos, and live feeds from ATEM).',
      'Spearheaded the development, deployment, and maintenance of robust RESTful APIs and conducted comprehensive code reviews.',
      'Implemented CI/CD pipelines to streamline deployment processes, utilising Docker environments to ensure high availability.',
      'Engineered an Enterprise Resource Planning (ERP) system using Odoo to optimise customer relationship and employee management workflows.',
      'Designed server-side and client-side logic for specialised industry solutions, including medical applications, church management software, and school attendance systems.',
    ],
  },
  {
    title: 'Finance Intern',
    company: 'Mombasa Continental Resort',
    location: 'Mombasa, Kenya',
    date: 'May 2024 – Jul 2024',
    type: 'Finance',
    points: [
      'Managed comprehensive treasury duties, including daily bank reconciliation, financial record analysis, and accurate reporting.',
      'Gained deep domain expertise in revenue management, accounts payable/receivable, and food & beverage control, providing critical business logic context for developing financial software.',
      'Handled cashiering, centralised purchasing, and store inventory operations (receiving, issuing, and stock-taking).',
    ],
  },
  {
    title: 'Sales & Shop Attendant',
    company: 'Danpay Retail Shop',
    location: 'Mombasa, Kenya',
    date: 'Seasonal (2022 – 2024)',
    type: 'Retail',
    points: [
      'Drove a 30% increase in retail sales through strategic customer engagement and efficient service delivery.',
      'Streamlined internal bookkeeping and purchasing/supplier selection processes, reducing operational friction.',
      'Resolved product obsolescence issues and managed daily M-Pesa (mobile money) transactions and reconciliations.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-grid">
          <header className="section-head reveal">
            <p className="eyebrow">Experience</p>
            <h2 className="section-title">From the finance office to production systems.</h2>
            <p className="section-note">
              Hands-on time in treasury, retail and hospitality operations now informs how I design
              and ship software.
            </p>
          </header>

          <ol className={styles.list}>
            {experiences.map((exp) => (
              <li key={`${exp.company}-${exp.title}`} className={`${styles.item} reveal`}>
                <div className={styles.itemHead}>
                  <div>
                    <h3 className={styles.role}>{exp.title}</h3>
                    <p className={styles.company}>
                      {exp.company} <span className={styles.location}>· {exp.location}</span>
                    </p>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.date}>{exp.date}</span>
                    <span className={`tag ${exp.type === 'Engineering' ? 'tag-accent' : ''}`}>
                      {exp.type}
                    </span>
                  </div>
                </div>
                <ul className={styles.points}>
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
