import React from 'react';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <h2>Contact</h2>
      <p>
        I’m happy to collaborate on new projects. Reach out by email or connect through the links below.
      </p>
      <div className="contact-actions">
        <a className="btn" href="mailto:hello@example.com">
          Email Me
        </a>
        <a className="btn btn-secondary" href="#contact">
          Let’s Talk
        </a>
      </div>
    </section>
  );
}
