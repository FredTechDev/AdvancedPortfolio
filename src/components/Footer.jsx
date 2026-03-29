import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            Fredrick<span>.</span>
          </div>
          <p className="copyright">&copy; {currentYear} Fredrick Omondi. All rights reserved.</p>
          <div className="social-links">
            <a href="linkdin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="github.com/FredTechDev" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </div>
      <style>{`
        .footer-section {
          padding: 4rem 0;
          border-top: 1px solid var(--glass-border);
          background: #080808;
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .footer-logo {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
        }
        .footer-logo span {
          color: var(--accent-color);
        }
        .copyright {
          font-size: 0.9rem;
          opacity: 0.5;
        }
        .social-links {
          display: flex;
          gap: 2rem;
        }
        .social-links a {
          font-size: 0.9rem;
          opacity: 0.6;
        }
        .social-links a:hover {
          opacity: 1;
          color: var(--accent-color);
        }
        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
