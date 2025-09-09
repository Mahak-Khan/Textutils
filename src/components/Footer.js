import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container text-center">
        <p style={{ margin: 0 }}>Connect with me:</p>
        <div className="my-2">
          <a
            href="https://github.com/Mahak-Khan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white mx-3"
            style={{ fontSize: '1.5rem' }}
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://linkedin.com/in/contactmahaksingh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white mx-3"
            style={{ fontSize: '1.5rem' }}
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
        <p style={{ fontSize: '0.9rem', color: '#aaa', marginTop: '10px' }}>
          © {new Date().getFullYear()} Mahak-Khan\. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
