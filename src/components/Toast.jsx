import React from 'react';

export default function Toast({ show }) {
  return (
    <div id="toast" className={`toast ${show ? 'show' : ''}`} role="alert">
      <div className="toast-icon">
        <i className="fa-solid fa-circle-check"></i>
      </div>
      <div className="toast-content">
        <h4>Message Sent!</h4>
        <p>I will get back to you shortly.</p>
      </div>
    </div>
  );
}
