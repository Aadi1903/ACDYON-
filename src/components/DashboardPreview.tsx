import { useState, useEffect } from 'react';
import { Database, Cpu, HardDrive, Zap, Info } from 'lucide-react';

interface ServiceDetail {
  id: string;
  name: string;
  desc: string;
  cost: number;
  savings: number;
  icon: React.ReactNode;
  color: string;
}

export default function DashboardPreview() {
  const [selectedServices, setSelectedServices] = useState({
    ec2: true,
    rds: true,
    s3: true,
    lambda: true,
  });

  const [displayCost, setDisplayCost] = useState(842.60);
  const [displaySavings, setDisplaySavings] = useState(126.40);

  const servicesList: ServiceDetail[] = [
    {
      id: 'ec2',
      name: 'EC2 Compute',
      desc: 'On-demand compute instances',
      cost: 420.00,
      savings: 80.00,
      icon: <Cpu size={16} />,
      color: 'var(--accent-primary)',
    },
    {
      id: 'rds',
      name: 'RDS Database',
      desc: 'Relational database service',
      cost: 280.00,
      savings: 40.00,
      icon: <Database size={16} />,
      color: 'var(--accent-secondary)',
    },
    {
      id: 's3',
      name: 'S3 Storage',
      desc: 'Simple storage service bucket',
      cost: 64.00,
      savings: 6.40,
      icon: <HardDrive size={16} />,
      color: 'var(--accent-warning)',
    },
    {
      id: 'lambda',
      name: 'AWS Lambda',
      desc: 'Serverless execution compute',
      cost: 78.00,
      savings: 0.00,
      icon: <Zap size={16} />,
      color: 'var(--accent-success)',
    },
  ];

  // Calculate actual totals
  const baseCost = 0.60; // to hit exact 842.60
  const baseSavings = 0.00; // to hit exact 126.40

  const targetCost = baseCost + servicesList.reduce((acc, service) => {
    return acc + (selectedServices[service.id as keyof typeof selectedServices] ? service.cost : 0);
  }, 0);

  const targetSavings = baseSavings + servicesList.reduce((acc, service) => {
    return acc + (selectedServices[service.id as keyof typeof selectedServices] ? service.savings : 0);
  }, 0);

  // Smooth number transitions (micro-interactions)
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 300; // 300ms transition
    const startCost = displayCost;
    const startSavings = displaySavings;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function
      const easeOutQuad = (x: number) => x * (2 - x);
      const easedProgress = easeOutQuad(progress);

      setDisplayCost(startCost + (targetCost - startCost) * easedProgress);
      setDisplaySavings(startSavings + (targetSavings - startSavings) * easedProgress);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [targetCost, targetSavings]);

  const toggleService = (id: string) => {
    setSelectedServices(prev => ({
      ...prev,
      [id]: !prev[id as keyof typeof prev]
    }));
  };

  // Determine architecture health based on toggled services
  let healthScore = 84;
  let healthLabel = 'Good';
  let healthColor = 'var(--accent-success)';

  const activeCount = Object.values(selectedServices).filter(Boolean).length;
  if (activeCount === 4) {
    healthScore = 84;
    healthLabel = 'Good';
    healthColor = 'var(--accent-success)';
  } else if (activeCount === 3) {
    healthScore = 91;
    healthLabel = 'Excellent';
    healthColor = 'var(--accent-success)';
  } else if (activeCount === 2) {
    healthScore = 96;
    healthLabel = 'Optimal';
    healthColor = 'var(--accent-success)';
  } else if (activeCount === 1) {
    healthScore = 99;
    healthLabel = 'Unused Capacity Cleared';
    healthColor = 'var(--accent-secondary)';
  } else {
    healthScore = 100;
    healthLabel = 'No Spend';
    healthColor = 'var(--text-muted)';
  }

  // Get recommendations/insights dynamically
  const getDynamicInsight = () => {
    if (selectedServices.rds && selectedServices.ec2) {
      return {
        title: 'Compute & DB Optimization Opportunity',
        text: 'RDS represents a significant portion of the estimated spend. Consider using Aurora Serverless or RDS Reserved Instances to reduce costs by up to 32%.',
      };
    }
    if (selectedServices.ec2) {
      return {
        title: 'EC2 Provisioning Warning',
        text: 'EC2 instance size defaults detected. Implementing automated instance scheduling could save $80.00/mo in non-production hours.',
      };
    }
    if (selectedServices.rds) {
      return {
        title: 'RDS Idle Snapshot cost',
        text: 'RDS instance is currently configured with over-allocated storage. Moving to gp3 volume type can trim $40.00/mo.',
      };
    }
    if (selectedServices.s3) {
      return {
        title: 'S3 Storage Lifecycle Optimization',
        text: 'S3 buckets contain non-current version logs. Setting up a lifecycle transition policy to Glacier Deep Archive can save $6.40/mo.',
      };
    }
    return {
      title: 'Infrastructure Cost Optimized',
      text: 'All non-essential infrastructure scaled down. Current architecture operates at maximum efficiency.',
    };
  };

  const currentInsight = getDynamicInsight();

  return (
    <div className="dashboard-preview-container fade-in" id="product-demo">
      <div className="dashboard-mockup">
        {/* Mock Header */}
        <div className="dashboard-header">
          <div className="dashboard-title-area">
            <span className="dashboard-dot" style={{ backgroundColor: healthColor, boxShadow: `0 0 8px ${healthColor}` }}></span>
            <span className="dashboard-title">Architecture Sandbox</span>
          </div>
          <span className="badge badge-indigo">Demo Sandbox Mode</span>
        </div>

        {/* Metrics Row */}
        <div className="dashboard-metrics-grid">
          <div className="metric-card">
            <span className="metric-card-label">Est. Monthly Cost</span>
            <span className="metric-card-val blue">${displayCost.toFixed(2)}</span>
          </div>
          <div className="metric-card">
            <span className="metric-card-label">Potential Optimization</span>
            <span className="metric-card-val green">${displaySavings.toFixed(2)}</span>
          </div>
        </div>

        {/* Mid Area - Service Breakdown & Interactive controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Services list with Cost Bars */}
          <div className="dashboard-services-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="dashboard-services-header">Service Spend Allocation</span>
              <span className="dashboard-label">Health Score: <strong style={{ color: healthColor }}>{healthScore}% ({healthLabel})</strong></span>
            </div>
            
            {servicesList.map(service => {
              const active = selectedServices[service.id as keyof typeof selectedServices];
              const percentage = active ? (service.cost / 842.60) * 100 : 0;
              
              return (
                <div key={service.id} className="service-row" style={{ opacity: active ? 1 : 0.4 }}>
                  <div className="service-meta">
                    <div className="service-icon-box" style={{ color: service.color }}>
                      {service.icon}
                    </div>
                    <span className="service-name">{service.name}</span>
                  </div>
                  <div className="service-bar-container">
                    <div 
                      className="service-bar" 
                      style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: service.color,
                        boxShadow: `0 0 8px ${service.color}40`
                      }}
                    ></div>
                  </div>
                  <span className="service-cost">${active ? service.cost.toFixed(2) : '0.00'}</span>
                </div>
              );
            })}
          </div>

          {/* Interactive controls */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <span className="dashboard-services-header" style={{ display: 'block', marginBottom: '12px' }}>
              Toggle Services to Analyze Architecture Savings
            </span>
            <div className="service-toggle-list">
              {servicesList.map(service => {
                const active = selectedServices[service.id as keyof typeof selectedServices];
                return (
                  <button
                    key={service.id}
                    className={`toggle-item ${active ? 'selected' : ''}`}
                    onClick={() => toggleService(service.id)}
                    aria-label={`Toggle ${service.name}`}
                    aria-pressed={active}
                    style={{ background: 'none', border: '1px solid var(--border-color)', width: '100%', textAlign: 'left' }}
                  >
                    <div className="toggle-meta">
                      <div className="service-icon-box" style={{ color: active ? '#fff' : service.color, backgroundColor: active ? service.color : 'rgba(255,255,255,0.02)' }}>
                        {service.icon}
                      </div>
                      <div className="toggle-details">
                        <span className="toggle-name">{service.name}</span>
                        <span className="toggle-desc">{service.desc}</span>
                      </div>
                    </div>
                    <div className="toggle-switch-wrapper">
                      <span className="toggle-cost-delta">
                        {active ? `+$${service.cost.toFixed(0)}` : 'Inactive'}
                      </span>
                      <div className="toggle-switch">
                        <div className="toggle-switch-handle"></div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Cost Analyzer Insight Box */}
        <div className="insight-box">
          <Info size={16} className="feature-icon" style={{ color: 'var(--accent-primary)', marginTop: '2px', flexShrink: 0 }} />
          <div className="insight-text">
            <div className="insight-title">{currentInsight.title}</div>
            {currentInsight.text}
          </div>
        </div>
      </div>
    </div>
  );
}
