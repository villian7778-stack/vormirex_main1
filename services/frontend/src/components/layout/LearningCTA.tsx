import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
  title?: string;
  highlightText?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
}

const LearningCTA = (props: Props) => {
  const navigate = useNavigate();

  const {
    title = 'Ready to Transform Your',
    highlightText = 'Learning?',
    description = 'Join 50,000+ learners already using Vormirex to make studying fun and effective. Your AI tutor is waiting!',
    primaryBtnText = 'Start Free Now',
    secondaryBtnText = 'Watch Demo',
  } = props;

  return (
    <div className="cta-container">
      <div className="cta-card">
        <div className="glow-effect"></div>

        <div className="cta-content">
          <div className="cta-badge">
            <Sparkles size={14} color="#ffffff" />
            <span>Start Learning Today</span>
          </div>

          <h1 className="cta-title">
            {title} <br />
            <span className="cta-highlight">{highlightText}</span>
          </h1>

          <p className="cta-description">{description}</p>

          <div className="cta-button-group">
            <button
              type="button"
              className="cta-btn-primary"
              onClick={() => navigate('/auth/signup')}
            >
              <Sparkles size={18} />
              {primaryBtnText}
            </button>

            <button type="button" className="cta-btn-secondary">{secondaryBtnText}</button>
          </div>
        </div>
      </div>

      <style>{`
        .cta-container { display: flex; justify-content: center; align-items: center; padding: 80px 20px; }
        .cta-card { position: relative; width: 100%; max-width: 900px; background: linear-gradient(145deg, #0f0a2e 0%, #1a1050 50%, #110d3a 100%); border: 1px solid rgba(139,92,246,0.25); border-radius: 40px; padding: 50px 40px 70px; overflow: hidden; text-align: center; box-shadow: 0 40px 100px -20px rgba(0,0,0,0.8), 0 0 60px rgba(124,58,237,0.08); }
        .glow-effect { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 600px; height: 400px; background: radial-gradient(circle, rgba(124, 58, 237, 0.18), transparent 70%); filter: blur(80px); z-index: 0; }
        .cta-content { position: relative; z-index: 1; }
        .cta-badge { display: inline-flex; align-items: center; gap: 8px; background: linear-gradient(135deg, #7c3aed, #4f46e5); color: #fff; padding: 6px 16px; border-radius: 100px; font-size: 13px; font-weight: 700; margin-bottom: 35px; box-shadow: 0 4px 16px rgba(124,58,237,0.35); }
        .cta-title { color: #fff; font-size: 52px; font-weight: 800; line-height: 1.1; margin-bottom: 20px; }
        .cta-highlight { background: linear-gradient(90deg, #a78bfa, #60a5fa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .cta-description { color: #94a3b8; font-size: 18px; max-width: 580px; margin: 0 auto 40px; }
        .cta-button-group { display: flex; gap: 16px; justify-content: center; margin-bottom: 50px; }
        .cta-btn-primary { display: flex; align-items: center; gap: 10px; background: linear-gradient(135deg, #7c3aed, #4f46e5); color: #fff; padding: 16px 36px; border-radius: 16px; font-weight: 700; border: none; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 20px rgba(124,58,237,0.40); }
        .cta-btn-primary:hover { transform: scale(1.03); box-shadow: 0 6px 28px rgba(124,58,237,0.60); }
        .cta-btn-secondary { background: rgba(139,92,246,0.08); color: #c4b5fd; border: 1px solid rgba(139,92,246,0.30); padding: 16px 36px; border-radius: 16px; cursor: pointer; transition: all 0.2s; }
        .cta-btn-secondary:hover { background: rgba(139,92,246,0.16); border-color: rgba(139,92,246,0.50); }
        .cta-store-group { display: flex; gap: 20px; justify-content: center; }
        .cta-store-button { display: flex; align-items: center; gap: 12px; background: #000; padding: 10px 24px; border-radius: 14px; color: white; border: 1px solid rgba(255,255,255,0.1); }
        .cta-store-text { display: flex; flex-direction: column; text-align: left; }
        .cta-store-label { font-size: 10px; color: #94a3b8; }
        .cta-store-name { font-size: 16px; font-weight: 600; }
        @media (max-width: 768px) { .cta-title { font-size: 36px; } .cta-button-group, .cta-store-group { flex-direction: column; align-items: center; } }
      `}</style>
    </div>
  );
};

export default LearningCTA;
