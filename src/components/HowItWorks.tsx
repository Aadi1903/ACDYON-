import { CloudLightning, Activity, HeartHandshake } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Connect',
      desc: 'Connect your AWS architecture or provide your infrastructure configuration.',
      icon: <CloudLightning size={24} />,
    },
    {
      num: '02',
      title: 'Analyze',
      desc: 'CloudCostLens evaluates services, estimated costs, and architecture choices.',
      icon: <Activity size={24} />,
    },
    {
      num: '03',
      title: 'Optimize',
      desc: 'Get actionable recommendations for reducing unnecessary cloud spending.',
      icon: <HeartHandshake size={24} />,
    },
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-indigo" style={{ marginBottom: '12px' }}>Workflow</span>
          <h2 className="section-title">How CloudCostLens Works</h2>
          <p className="section-description">
            Get from architecture schema to an optimized AWS bill in three simple steps.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, idx) => (
            <div key={step.num} className="step-card">
              <div className="step-number">
                {step.num}
              </div>
              <div className="feature-icon-box" style={{ marginBottom: '20px', color: 'var(--accent-secondary)' }}>
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
              
              {/* Desktop arrow connectors between step 1-2 and 2-3 */}
              {idx < 2 && (
                <div className="desktop-connector" aria-hidden="true">
                  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 10H38M38 10L30 2M38 10L30 18" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .desktop-connector {
          position: absolute;
          right: -24px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          display: block;
        }

        @media (max-width: 1024px) {
          .desktop-connector {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
