import React from 'react';
import { BookX, Youtube, Users, Clock, ArrowRight } from 'lucide-react';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: CardProps) => (
  <div className="feature-card">
    <div className="icon-container">{icon}</div>
    <h3 className="card-title">{title}</h3>
    <p className="card-description">{description}</p>
  </div>
);

const SoundFamiliar = () => {
  const features = [
    {
      icon: <BookX size={22} />,
      title: 'Boring Studies',
      description: 'Traditional learning feels like a chore',
    },
    {
      icon: <Youtube size={22} />,
      title: 'Confusing Content',
      description: 'Hours wasted on random videos',
    },
    {
      icon: <Users size={22} />,
      title: 'No Personal Help',
      description: 'Group classes leave you behind',
    },
    {
      icon: <Clock size={22} />,
      title: 'Time Wasted',
      description: 'Endless searching for answers',
    },
  ];

  return (
    <section className="sound-familiar-container">
      <div className="bg-gradient-glow"></div>

      <div className="header">
        <h2 className="main-title">
          Sound <span className="highlight">Familiar?</span>
        </h2>
        <p className="subtitle">
          We&apos;ve all been there. Traditional learning just doesn&apos;t cut
          it anymore.
        </p>
      </div>

      <div className="grid">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>

      <div className="cta-wrapper">
        <div className="cta-pill">
          <span className="cta-text">With Vormirex</span>
          <ArrowRight size={16} className="cta-arrow" />
          <span className="cta-highlight">Learning becomes fun!</span>
        </div>
      </div>

      <style>{`
        :root{
          /* Vormirex accent */
          --vx-accent: #a78bfa;
          --vx-accent-2: #7c3aed;
          --vx-accent-bg: rgba(139, 92, 246, 0.12);
          --vx-accent-border: rgba(139, 92, 246, 0.30);
        }

        .sound-familiar-container {
          color: #ffffff;
          padding: 100px 20px;
          font-family: 'Inter', sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          overflow: hidden;
        }

        .header {
          text-align: center;
          margin-bottom: 50px;
          position: relative;
          z-index: 2;
        }

        .main-title {
          font-size: 52px;
          font-weight: 800;
          margin: 0 0 16px 0;
          letter-spacing: -2px;
        }

        .highlight {
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          color: #94a3b8;
          font-size: 18px;
          max-width: 600px;
          margin: 0 auto;
          opacity: 0.85;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          width: 100%;
          max-width: 1200px;
          margin-bottom: 60px;
          position: relative;
          z-index: 2;
        }

        .feature-card {
          background: linear-gradient(145deg, #162032 0%, #1d3353 55%, #1f3860 100%);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 40px 30px;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          position: relative;
          overflow: hidden;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.10) inset,
            0 8px 32px rgba(0, 0, 0, 0.6);
        }

        /* Inner top-edge highlight — neumorphic light source */
        .feature-card::before {
          content: '';
          position: absolute;
          top: 0; left: 8%; right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent);
          pointer-events: none;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(106, 236, 225, 0.35);
          box-shadow:
            0 1px 0 rgba(255,255,255,0.12) inset,
            0 20px 50px rgba(0, 0, 0, 0.7),
            0 0 40px rgba(106, 236, 225, 0.10);
        }

        .icon-container {
          color: #a78bfa;
          margin-bottom: 24px;
          background: linear-gradient(135deg, rgba(139,92,246,0.20), rgba(79,70,229,0.08));
          border: 1px solid rgba(139,92,246,0.22);
          width: 46px;
          height: 46px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(124,58,237,0.18);
        }

        .card-title {
          font-size: 18px;
          font-weight: 700;
          margin: 0 0 12px 0;
          color: #ffffff;
          letter-spacing: -0.2px;
        }

        .card-description {
          font-size: 14px;
          color: #94a3b8;
          line-height: 1.65;
        }

        .cta-pill {
          display: flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          border: 1px solid rgba(255, 255, 255, 0.07);
          padding: 12px 28px;
          border-radius: 999px;
          z-index: 2;
          box-shadow: 0 4px 16px rgba(0,0,0,0.3);
        }

        .cta-text { color: #c9d1d9; }

        .cta-arrow { color: var(--vx-accent); }

        .cta-highlight {
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 600;
        }

        .bg-gradient-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 700px;
          height: 700px;
          background: radial-gradient(circle,
            rgba(124, 58, 237, 0.08) 0%,
            rgba(79, 70, 229, 0.04) 35%,
            transparent 70%);
          pointer-events: none;
          z-index: 1;
          filter: blur(4px);
        }

        @media (max-width: 1024px) {
          .grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .grid { grid-template-columns: 1fr; }
          .main-title { font-size: 38px; }
        }
      `}</style>
    </section>
  );
};

export default SoundFamiliar;
