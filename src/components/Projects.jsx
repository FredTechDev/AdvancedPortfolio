import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A modern online shopping experience built with React and Node.js.',
      tags: ['React', 'Node.js', 'Stripe'],
      image: '🛒'
    },
    {
      title: 'AI Task Manager',
      description: 'Intelligent productivity tool with natural language processing.',
      tags: ['Next.js', 'OpenAI', 'Prisma'],
      image: '🤖'
    },
    {
      title: 'Rentals Automation System',
      description: 'A sophisticated system with capability of handling all the bussiness processes in tenancy properties',
      tags: ['React', 'Expressjs', 'Nodejs', 'Mongodb', 'RestfullAPI', 'charts.io', 'Nodemailer', 'Tailwind css'],
      image: '📈'
    },
    {
      title: 'AI powered Agri-Smart System',
      description: 'an AI based web application used for diagnosing crops for various diseases ust by taking a snapshot of the deffective part',
      tags: ['React', 'Express', 'Mongodb', 'Nodejs']
    },
    {
      title: 'point of sales system',
      description: 'A sophisticated point of sales system with stunning UI and highly scalable backend',
      tags: ['Go', 'Postgres']
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-title">
          <h2 className="reveal">Featured Projects</h2>
          <div className="underline reveal" style={{ animationDelay: '0.1s' }}></div>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card glass reveal"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="project-image gradient-bg">
                <span>{project.image}</span>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <a href="#" className="project-link">View Project →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
        }
        .project-card {
          overflow: hidden;
          transition: var(--transition);
        }
        .project-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-color);
        }
        .project-image {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          opacity: 0.9;
        }
        .project-info {
          padding: 2rem;
        }
        .project-info h3 {
          font-size: 1.4rem;
          margin-bottom: 0.8rem;
        }
        .project-info p {
          font-size: 0.95rem;
          opacity: 0.7;
          margin-bottom: 1.5rem;
        }
        .project-tags {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }
        .tag {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.3rem 0.8rem;
          background: rgba(99, 102, 241, 0.1);
          color: var(--accent-color);
          border-radius: 4px;
        }
        .project-link {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--accent-color);
        }
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
