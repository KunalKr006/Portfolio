import React from 'react';

export default function PortfolioCard({ card, onPlayClick }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      className="portfolio-card"
      data-type="video"
      onMouseMove={handleMouseMove}
      onClick={() => onPlayClick(card.videoUrl)}
    >
      <div className="card-media-wrapper">
        <img src={card.thumbnail} alt={card.title + ' Thumbnail'} />
        <div className="card-overlay">
          <div className="card-play-btn">
            <svg viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="card-info">
        <span className="card-tag">{card.tag}</span>
        <h3 className="card-title">{card.title}</h3>
        <div className="card-meta">
          <span>
            <i className="fa-regular fa-clock"></i> {card.duration} Mins
          </span>
          <span>Client: {card.client}</span>
        </div>
      </div>
    </div>
  );
}
