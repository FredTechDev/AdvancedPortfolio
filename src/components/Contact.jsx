import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-title">
          <h2 className="reveal">Get In Touch</h2>
          <div className="underline reveal" style={{ animationDelay: '0.1s' }}></div>
        </div>
        <div className="contact-container glass reveal" style={{ animationDelay: '0.2s' }}>
          <div className="contact-info">
            <h3>Let's collaborate on your next big project.</h3>
            <p>I'm currently available for freelance work and full-time opportunities.</p>
            <div className="info-list">
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">onyangofred1005@gmail.com</span>
                <span className="info-label">Phone Number</span>
                <span className="info-value">+254729534077</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">Remote / Worldwide</span>
              </div>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" onClick={(e) => e.preventDefault()}>
              Send Message
            </button>
          </form>
        </div>
      </div>
      <style>{`
        .contact-container {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          padding: 4rem;
          gap: 4rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .contact-info h3 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }
        .contact-info p {
          opacity: 0.7;
          margin-bottom: 2.5rem;
        }
        .info-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .info-item {
          display: flex;
          flex-direction: column;
        }
        .info-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          opacity: 0.5;
          margin-bottom: 0.3rem;
        }
        .info-value {
          font-size: 1.1rem;
          font-weight: 500;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .form-group input, .form-group textarea {
          width: 100%;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          color: white;
          font-family: inherit;
          transition: var(--transition);
        }
        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--accent-color);
          background: rgba(255, 255, 255, 0.05);
        }
        @media (max-width: 992px) {
          .contact-container {
            grid-template-columns: 1fr;
            padding: 2.5rem;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
