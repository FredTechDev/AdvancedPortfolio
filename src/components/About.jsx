import React from 'react';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title">
          <h2 className="reveal">About Me</h2>
          <div className="underline reveal" style={{animationDelay: '0.1s'}}></div>
        </div>
        <div className="about-grid">
          <div className="about-text reveal" style={{animationDelay: '0.2s'}}>
            <p>
              I am a results-driven Full Stack Developer with a passion for creating 
              elegant solutions to complex problems. With a background in both 
              design and engineering, I bridge the gap between aesthetics and 
              functionality.
            </p>
            <p>
              My journey in tech began with a curiosity for how things work on the web, 
              which quickly evolved into a career dedicated to building 
              high-performance applications. I thrive in collaborative environments 
              and I'm always eager to learn new technologies. Currently a second year IT student 
              at MMUST, Kakamega.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Exp.</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">40+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">20+</span>
                <span className="stat-label">Clients</span>
              </div>
            </div>
          </div>
          <div className="about-image reveal" style={{animationDelay: '0.3s'}}>
            <div className="image-wrapper glass">
               <div className="placeholder-img gradient-bg">
                 <span>FO</span>
               </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .section-title {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-title h2 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .underline {
          width: 50px;
          height: 4px;
          background: var(--accent-color);
          margin: 0 auto;
          border-radius: 2px;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
        }
        .about-text p {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          opacity: 0.8;
        }
        .about-stats {
          display: flex;
          gap: 3rem;
          margin-top: 2rem;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
        }
        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent-color);
          font-family: 'Outfit', sans-serif;
        }
        .stat-label {
          font-size: 0.9rem;
          opacity: 0.6;
        }
        .image-wrapper {
          padding: 1rem;
          position: relative;
        }
        .placeholder-img {
          width: 100%;
          aspect-ratio: 1/1;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          font-weight: 800;
          color: white;
          opacity: 0.8;
        }
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .about-image {
            order: -1;
            max-width: 400px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
