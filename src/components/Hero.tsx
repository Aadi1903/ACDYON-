import { ArrowRight, Terminal } from 'lucide-react';
import DashboardPreview from './DashboardPreview';

export default function Hero() {
  const scrollToSandbox = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const sandbox = document.getElementById('product-demo');
    if (sandbox) {
      sandbox.scrollIntoView({ behavior: 'smooth' });
      // Optionally focus the first toggle button
      const firstToggle = sandbox.querySelector('button');
      if (firstToggle) {
        setTimeout(() => firstToggle.focus(), 600);
      }
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>
      
      <div className="container hero-grid">
        {/* Left column: Text Content */}
        <div className="hero-content fade-in" style={{ animationDelay: '100ms' }}>
          <div className="hero-eyebrow">
            <span className="badge badge-indigo">
              <Terminal size={12} style={{ marginRight: '6px' }} />
              AWS Cost Intelligence
            </span>
          </div>
          
          <h1 className="hero-headline">
            See where your cloud money goes. Know what to fix next.
          </h1>
          
          <p className="hero-subhead">
            CloudCostLens analyzes your AWS architecture, estimates infrastructure costs, and highlights practical opportunities to reduce unnecessary cloud spending.
          </p>
          
          <div className="hero-ctas">
            <a href="#product-demo" className="btn btn-primary" onClick={scrollToSandbox}>
              Analyze Your Architecture <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </a>
            <a href="#product-demo" className="btn btn-secondary" onClick={scrollToSandbox}>
              Explore the dashboard
            </a>
          </div>
          
          <div className="hero-trust-statement">
            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>✓</span>
            <span>Built for developers who want visibility before the next AWS bill.</span>
          </div>
        </div>

        {/* Right column: Interactive Dashboard Preview */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
