import React from 'react';
import PortfolioCard from './PortfolioCard';

export default function Portfolio({ onPlayClick }) {
  const projects = [
    {
      id: 1,
      videoUrl: 'https://res.cloudinary.com/dnzhmfotu/video/upload/v1780806964/0420_1_ohrezg.mp4',
      thumbnail: 'assets/dominor.png',
      tag: 'Commercial',
      title: 'Royal Bajaj Promotional Reel',
      duration: '1:00',
      client: 'Royal Bajaj'
    },
    {
      id: 2,
      videoUrl: 'https://res.cloudinary.com/dnzhmfotu/video/upload/v1780806761/KHATA___Official_Music_Video___Mihir_Kumar_ft._Jema___Prod_by_Veysigz_zlyljg.mp4',
      thumbnail: 'assets/khata.png',
      tag: 'Music Video',
      title: 'Khata - Mihir Kumar (Official Music Video)',
      duration: '3:15',
      client: 'Mihir Kumar'
    },
    {
      id: 3,
      videoUrl: 'https://res.cloudinary.com/dnzhmfotu/video/upload/v1780806851/Varanasi_-_A_cinematic_journey_through__Shiv_ki_Nagri__1_x54lo2.mp4',
      thumbnail: 'assets/banaras.jpg',
      tag: 'Socials & Vlog',
      title: 'Varanasi - A cinematic vlog',
      duration: '7:00',
      client: 'TravelWidKunal'
    }
  ];

  return (
    <section id="portfolio" className="section reveal">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            My <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="section-subtitle">A showcase of cinematic video edits.</p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <PortfolioCard key={project.id} card={project} onPlayClick={onPlayClick} />
          ))}
        </div>

        {/* View More on Google Drive Call to Action */}
        <div className="portfolio-more-actions">
          <a
            href="https://drive.google.com/drive/folders/1Z3Kj0q862og34i6lgWU_DZ-XOWucwng8?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-drive"
          >
            View All Projects on Google Drive <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
