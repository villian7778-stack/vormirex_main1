import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MobiusBackground from './MobiusBackground';

interface LandingPageProps {
  heroSubtitle?: string;
}

const VormirexLanding: React.FC<LandingPageProps> = ({
  heroSubtitle = 'Your friendly AI teacher available 24/7 to turn studying into an exciting adventure.',
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // NEW: check localStorage for logged-in user (set in VormirexAuth on login)
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    } catch (e) {
      console.error('Landing: Failed to read user from localStorage', e);
      setIsLoggedIn(false);
    }
  }, []);

  // NEW: handler for Start Free (kept same behavior, just extracted)
  const handleStartFree = () => {
    navigate('/auth/signup');
  };

  return (
    <div className="container">
      {/* Fixed animation — visible across whole page through transparent section headers */}
      <MobiusBackground />

      {/* Hero Section */}
      <main className="hero">
        <div className="glow-bg"></div>
        <div className="badge">
          <Sparkles size={14} className="cyan-text" />
          <span>AI-Powered Learning Platform</span>
        </div>
        <h1 className="hero-title">
          Learning That Feels <span className="cyan-text">Like Playing</span>
        </h1>
        <p className="hero-subtitle">{heroSubtitle}</p>

        {/* CTA Group */}
        <div className="cta-group">
          {/* If NOT logged in → Show Start Free */}
          {!isLoggedIn && (
            <button
              type="button"
              className="btn-primary-hero large"
              onClick={handleStartFree}
            >
              <Sparkles size={17} />
              Get Started
            </button>
          )}

          {/* If logged in → Show Back to Dashboard */}

          {/* Always show Try AI Demo */}
          <button type="button" className="btn-secondary large">
            <Play size={18} fill="currentColor" />
            Try AI Demo
          </button>
        </div>

        {/* TICKET #37 FIX: Visual divider between CTA and Stats */}
        <div className="section-divider"></div>

        {/* Stats */}
        <div className="stats-container">
          <div className="stat-item">
            <h3>10X</h3>
            <p>Smarter Learning Speed</p>
          </div>

          <div className="stat-item">
            <h3>24/7</h3>
            <p>AI Learning Support</p>
          </div>

          <div className="stat-item">
            <h3>100%</h3>
            <p>Personalized Guidance</p>
          </div>
        </div>

        {/* AI Chat Card */}
        <div className="ai-card-wrapper">
          <div className="status-indicator">
            <Circle size={8} fill="#a78bfa" color="#a78bfa" />
            <span>24/7 AI Active</span>
          </div>
          <div className="ai-card">
            <div className="ai-card-header">
              <div className="ai-avatar">
                <Sparkles size={20} color="#000" />
              </div>
              <div className="ai-info">
                <span className="ai-name">VORMIREX</span>
                <span className="ai-tag">AI Tutor</span>
              </div>
            </div>
            <p className="ai-message">
              Hello! 👋 I'm Vormirex, your personal AI learning companion. What
              would you like to learn today?
            </p>
            <div className="ai-suggestions">
              <button type="button" className="suggestion-chip">Math Help</button>
              <button type="button" className="suggestion-chip">Learn Python</button>
              <button type="button" className="suggestion-chip">English Practice</button>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { overflow-x: hidden; background-color: #0a0b14; }

        .container { min-height: 100vh; background: transparent; color: #fff; font-family: 'Inter', sans-serif; overflow-x: hidden; display: flex; flex-direction: column; align-items: center; position: relative; }

        .hero { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 92px 0 60px 0; position: relative; width: 100%; z-index: 1; }
        .hero::before { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(5,6,16,0.88) 0%, rgba(5,6,16,0.45) 20%, rgba(5,6,16,0.45) 75%, rgba(5,6,16,0.88) 100%); pointer-events: none; z-index: 0; }
        .hero > * { position: relative; z-index: 1; }
        .glow-bg { display: none; }

        .badge { background: rgba(15,7,40,0.85); backdrop-filter: blur(10px); border: 1px solid rgba(139,92,246,0.35); margin-top: 40px; padding: 8px 16px; border-radius: 20px; display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: #c4b5fd; margin-bottom: 24px; }
        .hero-title { font-size: 4rem; font-weight: 800; max-width: 850px; line-height: 1.1; margin-bottom: 20px; padding: 0 20px; text-shadow: 0 2px 24px rgba(0,0,0,0.9); }
        .cyan-text { color: #ffffff; }
        .hero-subtitle { color: #cbd5e1; font-size: 1.2rem; max-width: 600px; margin-bottom: 40px; padding: 0 20px; text-shadow: 0 1px 8px rgba(0,0,0,0.8); line-height: 1.6; }

        .cta-group { display: flex; gap: 20px; margin-bottom: 40px; flex-wrap: wrap; justify-content: center; padding: 0 20px; width: 100%; max-width: 500px; }
        .btn-primary-hero { background: linear-gradient(135deg, #7c3aed, #4f46e5); border: none; color: #ffffff; padding: 14px 32px; border-radius: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; transition: transform 0.2s ease, box-shadow 0.2s ease; box-shadow: 0 4px 20px rgba(124,58,237,0.45); }
        .btn-primary-hero svg { display: block; transform: translateY(1px); }
        .btn-primary-hero:hover { transform: scale(1.05); box-shadow: 0 6px 28px rgba(124,58,237,0.65); }
        .btn-primary-hero.large { padding: 16px 36px; font-size: 1rem; }
        .btn-secondary { background: rgba(139,92,246,0.08); border: 1px solid rgba(139,92,246,0.45); color: #a78bfa; padding: 14px 32px; border-radius: 12px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: transform 0.2s ease, background 0.2s ease; }
        .btn-secondary:hover { transform: scale(1.05); background: rgba(139,92,246,0.18); }
        .btn-secondary.large { padding: 16px 36px; font-size: 1rem; }

        .section-divider { width: 80%; max-width: 400px; height: 1px; background: linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent); margin: 20px 0 40px 0; }

        .stats-container { display: flex; gap: 60px; margin-bottom: 60px; }
        .stat-item { background: rgba(15,7,40,0.80); backdrop-filter: blur(8px); border: 1px solid rgba(139,92,246,0.20); border-radius: 14px; padding: 16px 24px; }
        .stat-item h3 { font-size: 2.5rem; margin: 0; background: linear-gradient(135deg, #a78bfa, #60a5fa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .stat-item p { color: #cbd5e1; font-size: 0.9rem; margin-top: 2px; }

        .ai-card-wrapper { width: 100%; max-width: 600px; position: relative; padding: 0 20px; }
        .status-indicator { position: absolute; top: -35px; right: 20px; display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: #cbd5e1; background: rgba(15,7,40,0.80); backdrop-filter: blur(6px); padding: 4px 10px; border-radius: 20px; }
        .ai-card { background: rgba(15,7,40,0.92); border: 1px solid rgba(139,92,246,0.35); border-radius: 24px; padding: 30px; text-align: left; backdrop-filter: blur(16px); box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 40px rgba(124,58,237,0.08); }
        .ai-card-header { display: flex; gap: 12px; margin-bottom: 15px; align-items: center; }
        .ai-avatar { width: 40px; height: 40px; background: linear-gradient(135deg, #7c3aed, #4f46e5); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 16px rgba(124,58,237,0.5); }
        .ai-info { display: flex; flex-direction: column; gap: 3px; }
        .ai-name { font-weight: 700; }
        .ai-tag { font-size: 0.7rem; color: #a78bfa; background: rgba(139,92,246,0.15); padding: 2px 8px; border-radius: 4px; width: fit-content; }
        .ai-message { color: #cbd5e1; line-height: 1.6; margin-bottom: 20px; }
        .ai-suggestions { display: flex; flex-wrap: wrap; gap: 8px; }
        .suggestion-chip { background: rgba(15,7,40,0.7); border: 1px solid rgba(139,92,246,0.28); color: #94a3b8; padding: 8px 16px; border-radius: 20px; cursor: pointer; font-size: 0.85rem; transition: all 0.2s ease; }
        .suggestion-chip:hover { background: rgba(139,92,246,0.18); border-color: #a78bfa; color: #a78bfa; }

        @media (max-width: 960px) { .hero-title { font-size: 2.5rem; } .stats-container { flex-direction: column; gap: 20px; } }
        @media (max-width: 480px) {
          .hero { padding: 60px 0 40px 0; }
          .badge { margin-top: 20px; margin-bottom: 20px; font-size: 0.75rem; padding: 6px 12px; }
          .hero-title { font-size: 1.85rem; margin-bottom: 16px; line-height: 1.15; }
          .hero-subtitle { font-size: 0.95rem; margin-bottom: 28px; padding: 0 24px; }
          .cta-group { flex-direction: column; gap: 12px; margin-bottom: 24px; padding: 0 24px; }
          .btn-primary-hero, .btn-secondary { width: 100%; justify-content: center; }
          .btn-primary-hero.large, .btn-secondary.large { padding: 14px 24px; font-size: 0.95rem; }
          .section-divider { width: 60%; margin: 16px 0 28px 0; }
          .stats-container { flex-direction: row; gap: 24px; margin-bottom: 40px; flex-wrap: wrap; justify-content: center; }
          .stat-item h3 { font-size: 1.75rem; }
          .stat-item p { font-size: 0.75rem; }
          .ai-card-wrapper { padding: 0 16px; }
          .ai-card { padding: 20px; }
          .status-indicator { top: -28px; font-size: 0.7rem; }
        }
        @media (max-width: 375px) {
          .hero-title { font-size: 1.65rem; }
          .hero-subtitle { font-size: 0.9rem; padding: 0 20px; }
          .stats-container { gap: 16px; }
          .stat-item h3 { font-size: 1.5rem; }
        }
      `}</style>
    </div>
  );
};

export default VormirexLanding;
