import React from 'react';
import { Linkedin, Github } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div>
            <p className={styles.name}>Mwakesi Osimel Talimon</p>
            <p className={styles.role}>Full-Stack Software Engineer · Nairobi, Kenya</p>
          </div>

          <nav aria-label="Footer">
            <ul className={styles.links}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#certifications">Credentials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <ul className={styles.socials}>
            <li>
              <a href="https://www.linkedin.com/in/talimon-mwakesi-a52b01337" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </li>
            <li>
              <a href="https://github.com/Tal200-cloud" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
                <Github size={18} />
              </a>
            </li>
            <li>
              <a href="https://wa.me/+254793692407" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
                <WhatsAppIcon size={18} />
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} Mwakesi Osimel Talimon. All rights reserved.</p>
          <p>
            <a href="mailto:talimonosimel@gmail.com">talimonosimel@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
