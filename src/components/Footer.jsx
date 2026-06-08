import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="container footer-container">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Kunal's Portfolio. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
