import React, { useState, useEffect, useRef } from 'react';

export default function Hero() {
  const words = ["Video Editor", "Commercial Editor", "Cinematic Editor", "Vlog Editor"];
  const [wordIndex, setWordIndex] = useState(0);
  const [animationClass, setAnimationClass] = useState('');
  const wrapperRef = useRef(null);

  // Dynamic Word Rotator
  useEffect(() => {
    const rotatorInterval = setInterval(() => {
      setAnimationClass('fade-out');
      setTimeout(() => {
        setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
        setAnimationClass('fade-in');
        setTimeout(() => {
          setAnimationClass('');
        }, 350);
      }, 350);
    }, 3000);

    return () => clearInterval(rotatorInterval);
  }, []);

  // Showreel 3D Tilt Effect
  const handleMouseMove = (e) => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || !wrapperRef.current) return;

    const rect = wrapperRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;

    const maxRotateX = 10;
    const maxRotateY = 12;

    const rotateX = ((yc - y) / yc) * maxRotateX;
    const rotateY = ((x - xc) / xc) * maxRotateY;

    wrapperRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (wrapperRef.current) {
      wrapperRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  return (
    <section id="home" className="hero">
      {/* Ambient Floating Color Blobs */}
      <div className="hero-bg-shapes">
        <div className="hero-blob hero-blob-1"></div>
        <div className="hero-blob hero-blob-2"></div>
        <div className="hero-blob hero-blob-3"></div>
      </div>

      {/* Ambient Montage Background Video */}
      <video className="hero-video-bg" autoPlay muted loop playsInline>
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-shot-of-a-man-looking-at-the-sea-42036-large.mp4"
          type="video/mp4"
        />
      </video>

      <div className="container hero-container">
        <div className="hero-content reveal active">
          <div className="hero-split">
            <div className="hero-left">
              <h1 className="hero-title">
                Hi, I am <span className="text-gradient">Kunal Kumar</span>
              </h1>
              <div className="hero-tagline">
                Creative{' '}
                <span className={`rotator-text ${animationClass}`}>
                  {words[wordIndex]}
                </span>
              </div>
              <p className="hero-description">
                I am a professional video editor dedicated to turning raw footage into engaging, cinematic stories.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Hire Me <i className="fa-solid fa-paper-plane"></i>
                </a>
              </div>
            </div>

            <div className="hero-right">
              {/* Embedded Inline Showreel video player with 3D tilt */}
              <div
                className="hero-video-wrapper"
                ref={wrapperRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <video controls loop playsInline poster="assets/kunal.png">
                  <source
                    src="https://res.cloudinary.com/dnzhmfotu/video/upload/v1780807145/0605_1_axtqng.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
