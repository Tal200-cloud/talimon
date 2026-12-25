import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './Projects.module.css';

const projectsData = [
  {
    title: 'Telemedicine Platform',
    description: 'Comprehensive telemedicine application with a FastAPI backend, PostgreSQL, and Redis. Features a PWA-enabled React Vite web frontend and React Native mobile app, fully containerised with Docker.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    category: 'fullstack',
    tech: ['FastAPI', 'React', 'React Native', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    title: 'Ecommerce SaaS Product',
    description: 'A robust platform designed to seamlessly connect retailers with producers and wholesalers, optimising the B2B supply chain.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    category: 'fullstack',
    tech: ['Laravel', 'MySQL', 'Next.js'],
  },
  {
    title: 'Property Management SaaS',
    description: 'Comprehensive property management software for rental houses, streamlining tenant billing, maintenance requests, and financial reporting.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'fullstack',
    tech: ['Laravel', 'MySQL', 'Next.js'],
  },
  {
    title: 'GWU Attendance System',
    description: 'Eliminated paper-based tracking errors by implementing a digital attendance system with automated SQLite reporting and analytics for administration.',
    image: '/gwu.png',
    category: 'fullstack',
    tech: ['Flask', 'SQLite3', 'JavaScript'],
  },
  {
    title: 'Church Presentation App',
    description: 'Desktop application using .NET Framework and WPF to manage and display songs, scriptures, announcements, PowerPoint presentations, pictures, videos, and live feeds from ATEM.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'desktop',
    tech: ['.NET Framework', 'WPF', 'SQLite', 'LiteDB'],
  },
  {
    title: 'Medical App',
    description: 'A secure containerised application for patient records with role-based access control to ensure data privacy and compliance.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'fullstack',
    tech: ['Docker', 'FastAPI', 'PostgreSQL', 'React'],
  },
  {
    title: 'Custom ERP System',
    description: 'Streamlined business operations by integrating inventory and HR modules into a single application, improving workflow efficiency.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'fullstack',
    tech: ['NestJS', 'MySQL', 'PHP'],
  },
  {
    title: 'Flower Shop Odoo Module',
    description: 'Custom Odoo module to handle perishable inventory logic, ensuring accurate stock levels and payment integration for fresh flower delivery.',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'fullstack',
    tech: ['Odoo 16', 'Python', 'XML'],
  },
];

const categoryLabel: Record<string, string> = {
  fullstack: 'Full-Stack',
  desktop: 'Desktop',
};

// The first two projects get the wide, featured treatment; the rest fill the grid.
const FEATURED_COUNT = 2;

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <header className={`${styles.head} reveal`}>
          <div>
            <p className="eyebrow">Selected projects</p>
            <h2 className="section-title">Software built around real operations.</h2>
          </div>
          <div className={styles.headAside}>
            <p>
              Eight builds spanning healthcare, commerce, property and enterprise operations,
              across web, mobile and desktop.
            </p>
            <a
              href="https://github.com/Tal200-cloud"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.headLink}
            >
              More on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </header>

        <div className={styles.grid}>
          {projectsData.map((project, index) => {
            const featured = index < FEATURED_COUNT;
            return (
              <article
                key={project.title}
                className={`${styles.card} ${featured ? styles.featured : ''} reveal`}
                style={
                  featured
                    ? undefined
                    : ({ '--reveal-delay': `${((index - FEATURED_COUNT) % 3) * 90}ms` } as React.CSSProperties)
                }
              >
                <div className={styles.media}>
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={project.image.startsWith('/') ? styles.screenshot : undefined}
                  />
                </div>
                <div className={styles.body}>
                  <p className={styles.meta}>
                    <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                    <span>{categoryLabel[project.category] ?? project.category}</span>
                  </p>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.description}>{project.description}</p>
                  <ul className={styles.tech} aria-label="Technologies used">
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
