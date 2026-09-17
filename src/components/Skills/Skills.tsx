import React from 'react';
import { Server, Database, Layout, Cpu, Wrench } from 'lucide-react';
import styles from './Skills.module.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend & Mobile',
      icon: <Layout size={24} />,
      skills: ['React', 'React Native', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS'],
    },
    {
      title: 'Backend & APIs',
      icon: <Server size={24} />,
      skills: ['Python', 'Laravel', 'FastAPI', 'NestJS', 'Flask', 'Node.js', '.NET Framework', 'WPF'],
    },
    {
      title: 'DevOps & Tools',
      icon: <Wrench size={24} />,
      skills: ['Docker', 'Docker Compose', 'CI/CD Pipelines', 'Git / GitHub', 'Yarn', 'ClickUp'],
    },
    {
      title: 'Databases & Storage',
      icon: <Database size={24} />,
      skills: ['PostgreSQL', 'MySQL', 'SQLite', 'LiteDB', 'Redis', 'Supabase'],
    },
    {
      title: 'SaaS & Enterprise Systems',
      icon: <Cpu size={24} />,
      skills: ['Odoo (E-commerce & ERP)', 'Property Management Software', 'Sun Accounting System', 'Oracle Opera PMS'],
    },
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <h2 className="section-title slide-up">Technical Expertise</h2>
        <div className={styles.skillsContainer}>
          {skillCategories.map((category, index) => (
            <div key={index} className={`${styles.skillCategory} fade-in`}>
              <h3>
                <span className={styles.icon}>{category.icon}</span>
                {category.title}
              </h3>
              <div className={styles.skillsGrid}>
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className={styles.skillBadge}>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
