import React from 'react';
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import styles from './Hero.module.css';

const glance = [
  { label: 'Focus', value: 'SaaS platforms, ERP systems and telemedicine' },
  { label: 'Core stack', value: 'FastAPI, Laravel, React, React Native, Next.js' },
  { label: 'Background', value: 'B.Com Accounting and HarvardX CS50' },
  { label: 'Based in', value: 'Nairobi, Kenya' },
];

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <p className={`eyebrow ${styles.kicker}`}>Full-Stack Software Engineer</p>
            <h1 className={styles.name}>
              <span>Mwakesi Osimel</span>
              <span className={styles.nameAccent}>Talimon</span>
            </h1>
            <p className={styles.lead}>
              Results-driven engineer with a unique foundation in commerce &amp; accounting,
              specialising in scalable SaaS products, telemedicine platforms, ERP systems,
              and financial software that actually moves the business.
            </p>

            <div className={styles.actions}>
              <a href="#projects" className="btn btn-primary">
                View my work <ArrowDownRight size={18} />
              </a>
              <a href="/osimel talimon.pdf" download className="btn btn-ghost">
                <Download size={18} /> Download CV
              </a>
            </div>

            <ul className={styles.socials}>
              <li>
                <a href="https://www.linkedin.com/in/talimon-mwakesi-a52b01337" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                  <Linkedin size={18} />
                </a>
              </li>
              <li>
                <a href="https://github.com/Tal200-cloud" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.socialLink}>
                  <Github size={18} />
                </a>
              </li>
              <li>
                <a href="https://wa.me/qr/7MADDXZXMDE7J1" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={styles.socialLink}>
                  <WhatsAppIcon size={18} />
                </a>
              </li>
            </ul>
          </div>

          <figure className={styles.portrait}>
            <div className={styles.portraitFrame}>
              <img
                src="/professionalimage.jpeg"
                alt="Mwakesi Osimel Talimon seated at a desk in a navy suit"
                width={1145}
                height={1374}
                fetchPriority="high"
              />
            </div>
            <figcaption className={styles.caption}>
              <span>Nairobi, Kenya</span>
              <span>Engineer &amp; Accountant</span>
            </figcaption>
          </figure>
        </div>

        <dl className={styles.glance}>
          {glance.map((item) => (
            <div key={item.label} className={styles.glanceItem}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
