import { Eye } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Brand info */}
        <div className="footer-brand">
          <a href="#" className="footer-logo" onClick={(e) => handleLinkClick(e, 'root')}>
            <div className="logo-icon-wrapper" style={{ width: '28px', height: '28px' }}>
              <Eye size={14} strokeWidth={2.5} />
            </div>
            <span>CloudCostLens</span>
          </a>
          <p className="footer-desc">
            Understand AWS infrastructure costs, analyze component allocation, and implement actionable architecture optimizations.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="footer-column">
          <span className="footer-column-title">Platform</span>
          <ul className="footer-links">
            <li>
              <a href="#product-demo" className="footer-link" onClick={(e) => handleLinkClick(e, 'product-demo')}>
                Interactive Sandbox
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="footer-link" onClick={(e) => handleLinkClick(e, 'how-it-works')}>
                How it works
              </a>
            </li>
            <li>
              <a href="#features" className="footer-link" onClick={(e) => handleLinkClick(e, 'features')}>
                Features
              </a>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="footer-column">
          <span className="footer-column-title">Developer Resources</span>
          <ul className="footer-links">
            <li>
              <a 
                href="https://github.com" 
                className="footer-link" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg> GitHub Repository
              </a>
            </li>
            <li>
              <span className="footer-link" style={{ cursor: 'default' }}>Documentation (Demo)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <div>
          &copy; {currentYear} CloudCostLens. Built for engineering teams.
        </div>
        <div style={{ color: 'var(--text-muted)' }}>
          All data displayed in this application is mock data for illustrative and demonstration purposes.
        </div>
      </div>
    </footer>
  );
}
