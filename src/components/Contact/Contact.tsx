'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Loader2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import styles from './Contact.module.css';

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('loading');

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/talimonosimel@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setStatus('success');
        setMessage('Message sent successfully!');
        form.reset();
      } else {
        throw new Error('Server error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <div className={styles.grid}>
          <div className="reveal">
            <p className="eyebrow">Contact</p>
            <h2 className={styles.title}>Let&rsquo;s talk.</h2>
            <p className={styles.intro}>
              Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
            </p>

            <ul className={styles.details}>
              <li>
                <Mail size={18} className={styles.icon} aria-hidden="true" />
                <a href="mailto:talimonosimel@gmail.com">talimonosimel@gmail.com</a>
              </li>
              <li>
                <Phone size={18} className={styles.icon} aria-hidden="true" />
                <a href="tel:+254793692407">+254 793 692 407</a>
              </li>
              <li>
                <MapPin size={18} className={styles.icon} aria-hidden="true" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>

            <ul className={styles.socials}>
              <li>
                <a href="https://www.linkedin.com/in/talimon-mwakesi-a52b01337" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
              </li>
              <li>
                <a href="https://wa.me/qr/7MADDXZXMDE7J1" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
                  <WhatsAppIcon size={18} />
                </a>
              </li>
              <li>
                <a href="https://github.com/Tal200-cloud" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
                  <Github size={18} />
                </a>
              </li>
            </ul>
          </div>

          <form className={`${styles.form} reveal`} onSubmit={handleSubmit}>
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" type="text" name="name" autoComplete="name" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" name="email" autoComplete="email" required />
              </div>
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-subject">
                Subject <span className={styles.optional}>Optional</span>
              </label>
              <input id="contact-subject" type="text" name="subject" />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" required rows={6}></textarea>
            </div>

            <div className={styles.formFooter}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className={styles.spinner} />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>

              <p
                role="status"
                className={status === 'error' ? styles.errorMsg : styles.successMsg}
              >
                {status === 'success' || status === 'error' ? message : ''}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
