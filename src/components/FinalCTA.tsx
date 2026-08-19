import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  const scrollToSandbox = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const sandbox = document.getElementById('product-demo');
    if (sandbox) {
      sandbox.scrollIntoView({ behavior: 'smooth' });
      // Focus first toggle button
      const firstToggle = sandbox.querySelector('button');
      if (firstToggle) {
        setTimeout(() => firstToggle.focus(), 600);
      }
    }
  };

  return (
    <section className="final-cta-section">
      <div className="container">
        <div className="final-cta-card">
          <h2 className="final-cta-title">
            Make your AWS architecture easier to understand.
          </h2>
          <p className="final-cta-desc">
            Start with visibility. Find the expensive parts. Decide what to optimize.
          </p>
          <a href="#product-demo" className="btn btn-primary" onClick={scrollToSandbox}>
            Analyze Your Architecture <ArrowRight size={16} style={{ marginLeft: '8px' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
