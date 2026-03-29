import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h2 className="reveal" style={{animationDelay: '0.1s'}}>Hi, I'm</h2>
          <h1 className="reveal" style={{animationDelay: '0.2s'}}>
            <span className="gradient-text">Fredrick Omondi</span>
          </h1>
          <h3 className="reveal" style={{animationDelay: '0.3s'}}>Full Stack Developer,UI/UX Designer,Data Scientist & ML/AI enthusiast</h3>
          <p className="reveal" style={{animationDelay: '0.4s'}}>
            Crafting digital experiences that merge functionality with stunning aesthetics. 
            Passionate about building scalable applications and intuitive user interfaces.
          </p>
          <div className="hero-btns reveal" style={{animationDelay: '0.5s'}}>
            <Link to="/projects" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-secondary">Get In Touch</Link>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="blob"></div>
      </div>
      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: 100px;
        }
        .hero-content {
          max-width: 700px;
          z-index: 2;
        }
        .hero-content h2 {
          font-size: 1.5rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
          color: var(--accent-color);
        }
        .hero-content h1 {
          font-size: 5rem;
          margin-bottom: 1rem;
          letter-spacing: -2px;
        }
        .hero-content h3 {
          font-size: 1.8rem;
          font-weight: 400;
          opacity: 0.8;
          margin-bottom: 1.5rem;
        }
        .hero-content p {
          font-size: 1.1rem;
          max-width: 550px;
          margin-bottom: 2.5rem;
          opacity: 0.7;
        }
        .hero-btns {
          display: flex;
          gap: 1.5rem;
        }
        .btn {
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1rem;
          transition: var(--transition);
        }
        .btn-primary {
          background: linear-gradient(135deg, var(--accent-color), var(--accent-secondary));
          color: white;
          box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
        }
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(99, 102, 241, 0.4);
        }
        .btn-secondary {
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          backdrop-filter: blur(5px);
        }
        .btn-secondary:hover {
          background: var(--glass-border);
          transform: translateY(-3px);
        }
        .hero-visual {
          position: absolute;
          right: -5%;
          top: 20%;
          width: 500px;
          height: 500px;
          z-index: 1;
        }
        .blob {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--accent-color), var(--accent-secondary));
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.2;
          animation: float 10s infinite ease-in-out;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 40px) scale(1.1); }
        }
        @media (max-width: 768px) {
          .hero-content h1 { font-size: 3.5rem; }
          .hero-content h3 { font-size: 1.4rem; }
          .hero-visual { width: 300px; height: 300px; right: -10%; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
