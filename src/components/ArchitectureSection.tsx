import { useState } from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

interface ReportDetail {
  title: string;
  cost: string;
  insight: string;
  opportunity: string;
  status: 'warning' | 'optimal' | 'info';
  details: string[];
}

export default function ArchitectureSection() {
  const [selectedNode, setSelectedNode] = useState<string>('all');

  const scanReports: Record<string, ReportDetail> = {
    all: {
      title: 'Full Infrastructure Cost Audit',
      cost: '$842.60/month',
      insight: 'Overall configuration is functional, but contains underutilized instances and non-lifecycle-managed storage assets.',
      opportunity: '$126.40/month savings identified',
      status: 'warning',
      details: [
        'Detected classic RDS instance configured with gp2 volumes instead of gp3.',
        'ECS compute cluster has memory allocation headroom of 42% over peak demand.',
        'S3 bucket contains non-current object versions older than 90 days.',
      ]
    },
    user: {
      title: 'User Traffic Gateway',
      cost: '$15.00/month',
      insight: 'Network bandwidth is optimized. Routing configured correctly through Route53 and CloudFront CDN.',
      opportunity: '$0.00/month savings',
      status: 'optimal',
      details: [
        'CloudFront caching ratio is at 94.2%.',
        'TLS version enforcement is up-to-date (v1.3).',
      ]
    },
    api: {
      title: 'API Gateway',
      cost: '$48.20/month',
      insight: 'Sufficient API throttling policies are active, but request caching could reduce compute hits.',
      opportunity: '$12.00/month savings',
      status: 'info',
      details: [
        'Underlying compute triggers can be memoized.',
        'Found 8 APIs without CORS strict configurations.',
      ]
    },
    ecs: {
      title: 'ECS Compute Node',
      cost: '$420.00/month',
      insight: 'Tasks are over-provisioned. CPU utilization peaks at 18%, suggesting task density is too low.',
      opportunity: '$80.00/month savings',
      status: 'warning',
      details: [
        'ECS Tasks can be scaled down by 25% safely.',
        'Recommended migration to Fargate Spot for non-critical queue processing tasks.',
      ]
    },
    rds: {
      title: 'RDS Database Instance',
      cost: '$280.00/month',
      insight: 'Storage volume uses legacy gp2. Primary database instance is idle during off-peak developer hours.',
      opportunity: '$40.00/month savings',
      status: 'warning',
      details: [
        'Convert storage system from gp2 to gp3 to save 20% on storage overhead.',
        'Configure database stop/start schedules for non-production environments.',
      ]
    },
    s3: {
      title: 'S3 Object Storage',
      cost: '$79.40/month',
      insight: 'Storage buckets contain high volume of old logs and temporary asset versions.',
      opportunity: '$14.40/month savings',
      status: 'warning',
      details: [
        'No lifecycle transition rule to Glacier tier found.',
        'Multi-version delete markers are accumulating.',
      ]
    }
  };

  const report = scanReports[selectedNode] || scanReports.all;

  return (
    <section className="architecture-section" id="product">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-indigo" style={{ marginBottom: '12px' }}>Interactive Scan</span>
          <h2 className="section-title">Tangible Architecture Analysis</h2>
          <p className="section-description">
            CloudCostLens overlays financial and infrastructure optimization insights directly onto your system topology.
          </p>
        </div>

        <div className="architecture-grid">
          {/* Left Side: SVG Visualization */}
          <div className="arch-visual-container">
            <div className="arch-scanner-line" aria-hidden="true"></div>
            
            <svg viewBox="0 0 400 300" className="arch-svg">
              {/* Definitions for arrow heads */}
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 2 L 8 5 L 0 8 z" fill="var(--border-color)" />
                </marker>
                <marker id="arrow-active" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 2 L 8 5 L 0 8 z" fill="var(--accent-secondary)" />
                </marker>
              </defs>

              {/* Connecting Flow Lines */}
              <path d="M 200 40 L 200 70" className={`arch-flow-line ${selectedNode === 'user' || selectedNode === 'api' ? 'active' : ''}`} markerEnd="url(#arrow-active)" />
              <path d="M 200 110 L 200 140" className={`arch-flow-line ${selectedNode === 'api' || selectedNode === 'ecs' ? 'active' : ''}`} markerEnd="url(#arrow-active)" />
              <path d="M 180 180 L 120 220" className={`arch-flow-line ${selectedNode === 'ecs' || selectedNode === 'rds' ? 'active' : ''}`} markerEnd="url(#arrow-active)" />
              <path d="M 220 180 L 280 220" className={`arch-flow-line ${selectedNode === 'ecs' || selectedNode === 's3' ? 'active' : ''}`} markerEnd="url(#arrow-active)" />

              {/* Nodes */}
              {/* User Node */}
              <g onClick={() => setSelectedNode('user')} style={{ cursor: 'pointer' }}>
                <rect x="150" y="10" width="100" height="30" rx="6" className={`arch-node ${selectedNode === 'user' ? 'active' : ''}`} />
                <text x="200" y="28" textAnchor="middle" className="arch-text-title">User Traffic</text>
              </g>

              {/* API Gateway */}
              <g onClick={() => setSelectedNode('api')} style={{ cursor: 'pointer' }}>
                <rect x="150" y="80" width="100" height="30" rx="6" className={`arch-node ${selectedNode === 'api' ? 'active' : ''}`} />
                <text x="200" y="98" textAnchor="middle" className="arch-text-title">API Gateway</text>
              </g>

              {/* ECS Compute */}
              <g onClick={() => setSelectedNode('ecs')} style={{ cursor: 'pointer' }}>
                <rect x="150" y="150" width="100" height="30" rx="6" className={`arch-node ${selectedNode === 'ecs' ? 'active' : ''}`} />
                <text x="200" y="168" textAnchor="middle" className="arch-text-title">ECS Compute</text>
              </g>

              {/* RDS Node */}
              <g onClick={() => setSelectedNode('rds')} style={{ cursor: 'pointer' }}>
                <rect x="50" y="230" width="100" height="30" rx="6" className={`arch-node ${selectedNode === 'rds' ? 'active' : ''}`} />
                <text x="100" y="248" textAnchor="middle" className="arch-text-title">RDS Database</text>
              </g>

              {/* S3 Node */}
              <g onClick={() => setSelectedNode('s3')} style={{ cursor: 'pointer' }}>
                <rect x="250" y="230" width="100" height="30" rx="6" className={`arch-node ${selectedNode === 's3' ? 'active' : ''}`} />
                <text x="300" y="248" textAnchor="middle" className="arch-text-title">S3 Storage</text>
              </g>
            </svg>
            <div style={{ position: 'absolute', bottom: '12px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              🖱️ Click any node above to isolate the scanner report.
            </div>
          </div>

          {/* Right Side: Scan Analysis Logs */}
          <div className="arch-details-card">
            <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span className="badge badge-indigo" style={{ marginBottom: '8px' }}>Analysis Scanner</span>
                  <h3 style={{ fontSize: '1.25rem' }}>{report.title}</h3>
                </div>
                {selectedNode !== 'all' && (
                  <button 
                    onClick={() => setSelectedNode('all')}
                    className="btn btn-secondary" 
                    style={{ padding: '4px 8px', fontSize: '0.75rem', borderRadius: '4px' }}
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '16px', borderBlock: '1px solid var(--border-color)', paddingBlock: '16px' }}>
                <div>
                  <div className="dashboard-label" style={{ marginBottom: '4px' }}>Component Cost</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                    {report.cost}
                  </div>
                </div>
                <div>
                  <div className="dashboard-label" style={{ marginBottom: '4px' }}>Potential Savings</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold', fontSize: '1.2rem', color: report.status === 'optimal' ? 'var(--text-muted)' : 'var(--accent-success)' }}>
                    {report.opportunity}
                  </div>
                </div>
              </div>

              <div>
                <div className="dashboard-label" style={{ marginBottom: '8px' }}>Insight Summary</div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{report.insight}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="dashboard-label">Scanner Observations</div>
                {report.details.map((detail, idx) => (
                  <div key={idx} className={`log-item ${report.status === 'warning' ? 'warning' : ''}`}>
                    {report.status === 'warning' ? (
                      <ShieldAlert size={14} className="log-badge warn" />
                    ) : (
                      <CheckCircle2 size={14} className="log-badge info" style={{ color: 'var(--accent-secondary)' }} />
                    )}
                    <div>
                      <span className="log-message">{detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
