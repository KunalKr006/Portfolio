import React, { useEffect, useRef } from 'react';

export default function VideoModal({ isOpen, videoUrl, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isOpen && videoRef.current && videoUrl) {
      videoRef.current.src = videoUrl;
      videoRef.current.play().catch((err) => console.log('Autoplay blocked:', err));
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = '';
    }
  }, [isOpen, videoUrl]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e) => {
    if (e.target.id === 'videoModal') {
      onClose();
    }
  };

  return (
    <div
      id="videoModal"
      className={`modal ${isOpen ? 'active' : ''}`}
      onClick={handleBackdropClick}
      aria-hidden={!isOpen}
      role="dialog"
    >
      <button className="modal-close" aria-label="Close Video Modal" onClick={onClose}>
        <i className="fa-solid fa-xmark"></i>
      </button>
      <div className="video-modal-content">
        <video ref={videoRef} controls loop playsInline></video>
      </div>
    </div>
  );
}
