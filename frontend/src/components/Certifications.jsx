import React from 'react';

const certifications = [
  { title: 'React Developer', issuer: 'Coursera' },
  { title: 'JavaScript Algorithms', issuer: 'freeCodeCamp' },
  { title: 'Responsive Web Design', issuer: 'Udemy' },
];

export default function Certifications() {
  return (
    <section className="section certifications" id="certifications">
      <h2>Certifications</h2>
      <ul>
        {certifications.map((cert) => (
          <li key={cert.title}>
            <strong>{cert.title}</strong> — {cert.issuer}
          </li>
        ))}
      </ul>
    </section>
  );
}
