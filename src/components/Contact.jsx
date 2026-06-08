import React, { useState } from 'react';

export default function Contact({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim(),
      message: !formData.message.trim(),
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.message) {
      return;
    }

    setIsSubmitting(true);

    const bodyData = new FormData();
    bodyData.append('name', formData.name);
    bodyData.append('email', formData.email);
    bodyData.append('message', formData.message);

    fetch('https://formspree.io/f/mqeopqwg', {
      method: 'POST',
      body: bodyData,
      headers: {
        Accept: 'application/json',
      },
    })
      .then((response) => {
        if (response.ok) {
          onSubmitSuccess();
          setFormData({ name: '', email: '', message: '' });
        } else {
          throw new Error('Form submission failed');
        }
      })
      .catch((error) => {
        console.error('Submission error:', error);
        alert('Oops! There was a problem sending your message. Please try again or email directly.');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="section reveal">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Let's Create <span className="text-gradient">Something Epic</span>
          </h2>
          <p className="section-subtitle">
            Ready to elevate your story? Fill out the form or reach out via email for editing, or collaborative
            projects.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3 className="contact-info-title">Contact Information</h3>
            <p>
              Open for freelance contracts, part-time/full-time editor positions, and music/short film collaborations.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="contact-item-text">
                  <h4>Email</h4>
                  <p>aayush.kunal21@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="contact-item-text">
                  <h4>Based In</h4>
                  <p>Chaibasa, Jharkhand (Available Globally)</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a
                href="https://www.youtube.com/@TravelWidKunal"
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fa-brands fa-youtube"></i>
              </a>
              <a
                href="https://www.instagram.com/kunal_aayush_k2"
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form" name="contact">
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder=" "
                value={formData.name}
                onChange={handleInputChange}
                style={{ borderColor: errors.name ? 'var(--color-accent)' : '' }}
                required
              />
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
            </div>

            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder=" "
                value={formData.email}
                onChange={handleInputChange}
                style={{ borderColor: errors.email ? 'var(--color-accent)' : '' }}
                required
              />
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
            </div>

            <div className="form-group">
              <textarea
                id="message"
                name="message"
                className="form-input"
                placeholder=" "
                value={formData.message}
                onChange={handleInputChange}
                style={{ borderColor: errors.message ? 'var(--color-accent)' : '' }}
                required
              ></textarea>
              <label htmlFor="message" className="form-label">
                Tell me about your project...
              </label>
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>Sending...</>
              ) : (
                <>
                  Send Message <i className="fa-solid fa-paper-plane"></i>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
