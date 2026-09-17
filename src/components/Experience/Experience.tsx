import React from 'react';
import { Briefcase, Calendar, TrendingUp } from 'lucide-react';
import styles from './Experience.module.css';

const Experience = () => {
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

  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <h2 className="section-title slide-up">Experience</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={`${styles.timelineItem} slide-up`}>
              <div className={styles.timelineDot}>
                {exp.type === 'Engineering' ? <Briefcase size={18} /> : <TrendingUp size={18} />}
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <div>
                    <h3>{exp.title}</h3>
                    <h4 className={styles.company}>
                      {exp.company} <span className={styles.location}>· {exp.location}</span>
                    </h4>
                  </div>
                  <div className={styles.timelineMeta}>
                    <div className={styles.timelineDate}>
                      <Calendar size={14} />
                      <span>{exp.date}</span>
                    </div>
                    <span className={`${styles.typeBadge} ${styles[`type${exp.type}`]}`}>{exp.type}</span>
                  </div>
                </div>
                <ul className={styles.pointsList}>
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
