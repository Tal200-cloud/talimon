import React from 'react';
import { User, Mail, MapPin, GraduationCap, Award, Phone, Github, Linkedin, Download } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  const details = [
    { icon: <User size={18} />, label: 'Name', value: 'Mwakesi Osimel Mwakesi' },
    { icon: <Mail size={18} />, label: 'Email', value: 'talimonosimel@gmail.com' },
    { icon: <Phone size={18} />, label: 'Phone', value: '+254 793 692 407' },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Nairobi, Kenya' },
    { icon: <GraduationCap size={18} />, label: 'Education', value: 'B.Com Accounting, Cooperative University of Kenya (Dec 2025)' },
    { icon: <Award size={18} />, label: 'Certifications', value: 'HarvardX CS50 (Feb 2025) · Canva 101 (May 2025)' },
  ];

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <h2 className="section-title slide-up">About Me</h2>
        <div className={styles.aboutContent}>

          <div className={`${styles.aboutImageCol} fade-left`}>
            <div className={styles.aboutImageWrapper}>
              <img src="/professionalimage.jpeg" alt="Osimel Mwakesi, professional photo" className={styles.aboutImage} />
            </div>
            <div className={styles.aboutSocials}>
              <a href="https://www.linkedin.com/in/talimon-mwakesi-a52b01337" target="_blank" rel="noopener noreferrer" className={styles.aboutSocialLink} aria-label="LinkedIn">
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/Tal200-cloud" target="_blank" rel="noopener noreferrer" className={styles.aboutSocialLink} aria-label="GitHub">
                <Github size={18} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="fade-right">
            <div className={styles.aboutText}>
              <h3>Who I Am</h3>
              <p>
                Results-driven Full-Stack Software Engineer with a unique foundation in commerce and accounting,
                specialising in scalable SaaS products, from e-commerce and telemedicine platforms to ERP and
                property management software.
              </p>
              <p>
                Proficient in modern frameworks (Laravel, React, React Native, Next.js, FastAPI) and DevOps
                practices (Docker, CI/CD). What sets me apart is my ability to translate complex business
                requirements, ERP workflows, financial logic, hospitality systems, directly into efficient,
                automated technical solutions.
              </p>

              <div className={styles.aboutDetails}>
                {details.map((detail, index) => (
                  <div key={index} className={styles.detailItem}>
                    <span className={styles.icon}>{detail.icon}</span>
                    <span><strong>{detail.label}:</strong> {detail.value}</span>
                  </div>
                ))}
              </div>

              <div className={styles.aboutActions}>
                <a href="/osimel talimon.pdf" className={`btn btn-primary ${styles.cvBtn}`} target="_blank" rel="noopener noreferrer" download>
                  <Download size={16} /> Download CV
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
