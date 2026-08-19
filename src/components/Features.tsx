import { Eye, Layers, Sparkles, FileCode } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Cost Visibility',
      desc: 'Understand estimated spending across your cloud services, broken down by resource and application stack.',
      icon: <Eye size={20} />,
    },
    {
      title: 'Architecture Insights',
      desc: 'Identify architectural patterns, unattached storage, and idle resources that contribute to billing leakage.',
      icon: <Layers size={20} />,
    },
    {
      title: 'Actionable Recommendations',
      desc: 'Receive clear, developer-centric directions to trim waste instead of parsing raw, complex billing reports.',
      icon: <Sparkles size={20} />,
    },
    {
      title: 'Infrastructure as Code',
      desc: 'Generate optimization suggestions that plug directly into Terraform, CloudFormation, or Pulumi workflows.',
      icon: <FileCode size={20} />,
    },
  ];

  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-indigo" style={{ marginBottom: '12px' }}>Features</span>
          <h2 className="section-title">Designed for Engineering Teams</h2>
          <p className="section-description">
            CloudCostLens bridges the gap between system architecture diagrams and cloud billing statements.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="card feature-card">
              <div className="feature-icon-box">
                {feature.icon}
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
