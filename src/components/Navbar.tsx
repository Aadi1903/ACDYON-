import { useState, useEffect } from 'react';
import { Menu, X, Eye } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar" style={scrolled ? { borderBottomColor: 'rgba(99, 102, 241, 0.15)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' } : {}}>
      <div className="container navbar-container">
        {/* Logo */}
        <a href="#" className="navbar-logo" onClick={(e) => handleLinkClick(e, 'root')}>
          <div className="logo-icon-wrapper">
            <Eye size={18} strokeWidth={2.5} />
          </div>
          <span>CloudCostLens</span>
        </a>

        {/* Desktop Links */}
        <ul className="navbar-links">
          <li>
            <a href="#product-demo" className="navbar-link" onClick={(e) => handleLinkClick(e, 'product-demo')}>
              Product
            </a>
          </li>
          <li>
            <a href="#how-it-works" className="navbar-link" onClick={(e) => handleLinkClick(e, 'how-it-works')}>
              How it works
            </a>
          </li>
          <li>
            <a href="#features" className="navbar-link" onClick={(e) => handleLinkClick(e, 'features')}>
              Features
            </a>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="navbar-actions">
          <a href="#auth" className="btn btn-secondary" onClick={(e) => e.preventDefault()}>
            Sign in
          </a>
          <a href="#product-demo" className="btn btn-primary" onClick={(e) => handleLinkClick(e, 'product-demo')}>
            Get Started
          </a>
          <button
            className="navbar-mobile-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar-mobile-menu ${isOpen ? 'open' : ''}`}>
        <ul className="navbar-mobile-links">
          <li>
            <a href="#product-demo" className="navbar-mobile-link" onClick={(e) => handleLinkClick(e, 'product-demo')}>
              Product
            </a>
          </li>
          <li>
            <a href="#how-it-works" className="navbar-mobile-link" onClick={(e) => handleLinkClick(e, 'how-it-works')}>
              How it works
            </a>
          </li>
          <li>
            <a href="#features" className="navbar-mobile-link" onClick={(e) => handleLinkClick(e, 'features')}>
              Features
            </a>
          </li>
        </ul>
        <div className="navbar-mobile-actions">
          <a href="#auth" className="btn btn-secondary" style={{ width: '100%' }} onClick={(e) => e.preventDefault()}>
            Sign in
          </a>
          <a href="#product-demo" className="btn btn-primary" style={{ width: '100%' }} onClick={(e) => handleLinkClick(e, 'product-demo')}>
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
