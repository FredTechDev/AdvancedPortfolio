import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Wrench, Database, Cpu, Globe, Layout, Shield } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Layout className="skill-icon" />,
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma', 'HTML5', 'CSS3'],
      color: '#6366f1'
    },
    {
      title: 'Backend',
      icon: <Server className="skill-icon" />,
      skills: ['Node.js', 'Express', 'GraphQL', 'Go', 'JavaFx', 'Django', 'Flask'],
      color: '#a855f7'
    },
    {
      title: 'Tools',
      icon: <Wrench className="skill-icon" />,
      skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma', 'Render', 'Heroku'],
      color: '#ec4899'
    },
    {
      title: 'Databases',
      icon: <Database className="skill-icon" />,
      skills: ['SQlite', 'MySQL', 'Postgres', 'Redis', 'Mongodb'],
      color: '#10b981'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-title"
        >
          <h2 className="reveal">Skills & <span className="gradient-text">Expertise</span></h2>
          <div className="underline"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="skills-grid"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="skill-card glass"
              style={{ '--accent-soft': category.color + '22', '--accent-main': category.color }}
            >
              <div className="card-header">
                <div className="icon-wrapper" style={{ color: category.color }}>
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skill-list">
                {category.skills.map((skill, sIndex) => (
                  <motion.span 
                    key={sIndex} 
                    className="skill-tag"
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: category.color,
                      color: '#fff',
                      boxShadow: `0 0 15px ${category.color}66`
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
              
              <div className="card-glow" style={{ background: `radial-gradient(circle at center, ${category.color}15 0%, transparent 70%)` }}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
          overflow: hidden;
        }

        .section-title {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title h2 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .underline {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, var(--accent-color), var(--accent-secondary));
          margin: 0 auto;
          border-radius: 2px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .skill-card {
          position: relative;
          padding: 2.5rem;
          border: 1px solid var(--glass-border);
          transition: border-color 0.4s ease;
          overflow: hidden;
          z-index: 1;
        }

        .skill-card:hover {
          border-color: var(--accent-main);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .icon-wrapper {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--accent-soft);
          border-radius: 12px;
        }

        .skill-icon {
          width: 24px;
          height: 24px;
        }

        .skill-card h3 {
          font-size: 1.5rem;
          color: var(--text-color);
        }

        .skill-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .skill-tag {
          padding: 0.5rem 1.2rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--glass-border);
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: default;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          z-index: -1;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .skill-card:hover .card-glow {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .section-title h2 {
            font-size: 2.5rem;
          }
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
