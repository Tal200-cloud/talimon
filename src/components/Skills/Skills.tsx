import React from 'react';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Frontend & Mobile',
    skills: ['React', 'React Native', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS'],
  },
  {
    title: 'Backend & APIs',
    skills: ['Python', 'Laravel', 'FastAPI', 'NestJS', 'Flask', 'Node.js', '.NET Framework', 'WPF'],
  },
  {
    title: 'DevOps & Tools',
    skills: ['Docker', 'Docker Compose', 'CI/CD Pipelines', 'Git / GitHub', 'Yarn', 'ClickUp'],
  },
  {
    title: 'Databases & Storage',
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'LiteDB', 'Redis', 'Supabase'],
  },
  {
    title: 'SaaS & Enterprise Systems',
    skills: ['Odoo (E-commerce & ERP)', 'Property Management Software', 'Sun Accounting System', 'Oracle Opera PMS'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-grid">
          <header className="section-head reveal">
            <p className="eyebrow">Technical expertise</p>
            <h2 className="section-title">The stack I build with.</h2>
            <p className="section-note">
              From interface to database to deployment, plus the enterprise systems the software
              has to work alongside.
            </p>
          </header>

          <div className={styles.table}>
            {skillCategories.map((category) => (
              <div key={category.title} className={`${styles.row} reveal`}>
                <h3 className={styles.category}>{category.title}</h3>
                <ul className={styles.skills}>
                  {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
