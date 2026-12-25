import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import styles from './About.module.css';

const details: { label: string; value: string; href?: string }[] = [
  { label: 'Email', value: 'talimonosimel@gmail.com', href: 'mailto:talimonosimel@gmail.com' },
  { label: 'Phone', value: '+254 793 692 407', href: 'tel:+254793692407' },
  { label: 'Location', value: 'Nairobi, Kenya' },
  { label: 'Education', value: 'B.Com Accounting, Cooperative University of Kenya (Dec 2025)' },
  { label: 'Certifications', value: 'HarvardX CS50 (Feb 2025) · Canva 101 (May 2025)' },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-grid">
          <header className="section-head reveal">
            <p className="eyebrow">About</p>
            <h2 className="section-title">
              Engineering, with an accountant&rsquo;s eye for the business.
            </h2>
          </header>

          <div>
            <div className={`${styles.prose} reveal`}>
              <p className={styles.lead}>
                Results-driven Full-Stack Software Engineer with a unique foundation in commerce and
                accounting, specialising in scalable SaaS products, from e-commerce and telemedicine
                platforms to ERP and property management software.
              </p>
              <p>
                Proficient in modern frameworks (Laravel, React, React Native, Next.js, FastAPI) and
                DevOps practices (Docker, CI/CD). What sets me apart is my ability to translate
                complex business requirements, ERP workflows, financial logic, hospitality systems,
                directly into efficient, automated technical solutions.
              </p>
            </div>

            <dl className={`${styles.details} reveal`}>
              {details.map((detail) => (
                <div key={detail.label} className={styles.detailRow}>
                  <dt>{detail.label}</dt>
                  <dd>
                    {detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className={`${styles.actions} reveal`}>
              <a href="/osimel talimon.pdf" className="btn btn-primary" target="_blank" rel="noopener noreferrer" download>
                <Download size={18} /> Download CV
              </a>
              <a href="https://www.linkedin.com/in/talimon-mwakesi-a52b01337" target="_blank" rel="noopener noreferrer" className={styles.textLink}>
                LinkedIn <ArrowUpRight size={16} />
              </a>
              <a href="https://github.com/Tal200-cloud" target="_blank" rel="noopener noreferrer" className={styles.textLink}>
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
