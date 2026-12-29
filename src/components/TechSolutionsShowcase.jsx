import React, { useState } from 'react';
import { 
  Smartphone, 
  Server, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Activity, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  Code2, 
  Play
} from 'lucide-react';

const architectureLayers = [
  {
    id: 'client',
    number: '01',
    name: 'Client, Mobile & Edge UI Tier',
    icon: Smartphone,
    tag: 'React 19 · Mobile',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.4)',
    summary: 'Code-split React 19 & Next.js web apps, Progressive Web Apps (PWA), and native/cross-platform mobile experiences built with Flutter and Kotlin Jetpack Compose.',
    technologies: ['React 19 + TypeScript', 'Next.js App Router', 'Flutter / Material 3', 'Kotlin Jetpack Compose', 'PWA Service Workers'],
    metrics: { latency: '14ms', availability: '99.99%', protocols: 'HTTP/3 · WSS' },
    deliverables: ['Cross-Platform Mobile Apps', 'SSR & Edge Web Portals', 'Offline-First PWAs']
  },
  {
    id: 'api',
    number: '02',
    name: 'Edge API Gateway & Microservices',
    icon: Server,
    tag: 'Serverless · APIs',
    color: '#818cf8',
    glow: 'rgba(129, 140, 248, 0.4)',
    summary: 'Low-latency serverless functions and microservice gateways featuring schema validation, rate limiting, GraphQL, and real-time WebSocket streams.',
    technologies: ['Node.js & Express', 'Vercel Edge & Serverless', 'GraphQL & REST APIs', 'WebSockets Streaming', 'Rate Limiting & Idempotency'],
    metrics: { latency: '11ms', availability: '99.99%', protocols: 'JSON / GraphQL / gRPC' },
    deliverables: ['Telebirr / CBE Payment APIs', 'Fayda Digital ID Connectors', 'Real-Time Notification Hubs']
  },
  {
    id: 'enterprise',
    number: '03',
    name: 'AI Agents & Enterprise Logic Engine',
    icon: Cpu,
    tag: 'AI · ERP Core',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.4)',
    summary: 'Intelligent LLM/Gemini workflows paired with Goldman Tech PLC enterprise automation—custom ERP modules, E-Commerce engines, and event-driven queues.',
    technologies: ['Gemini & OpenAI LLM APIs', 'Prompt Engineering & RAG', 'Custom ERP & Inventory', 'E-Commerce Checkouts', 'Event-Driven Queues'],
    metrics: { latency: '22ms', availability: '99.96%', protocols: 'LLM / Pub-Sub' },
    deliverables: ['AI Assistants & Copilots', 'Enterprise ERP Systems', 'Omnichannel E-Commerce']
  },
  {
    id: 'data',
    number: '04',
    name: 'Cloud-Native Autoscaling & Data Tier',
    icon: Database,
    tag: 'KEDA · Cloud Data',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.4)',
    summary: 'ACID-compliant relational and distributed document stores running alongside Redis caching, Docker containers, and KEDA event-driven autoscaling on Azure.',
    technologies: ['Azure Container Apps & KEDA', 'PostgreSQL & MySQL (ACID)', 'MongoDB & Redis Cache', 'Docker Containers', 'GitHub Actions CI/CD'],
    metrics: { latency: '7ms', availability: '99.99%', protocols: 'SQL / Redis / OCI' },
    deliverables: ['Zero-Downtime Revisions', 'Autoscaling Cloud Workloads', 'ACID Ledger Architecture']
  },
  {
    id: 'security',
    number: '05',
    name: 'Zero-Trust Security Perimeter',
    icon: ShieldCheck,
    tag: 'Zero-Trust · OWASP',
    color: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.4)',
    summary: 'Defense-in-depth engineering aligned with OWASP Top 10: OAuth 2.0 / JWT with MFA, AES-256 encryption, strict CSP headers, and sanitized inputs.',
    technologies: ['OAuth 2.0, JWT & MFA', 'OWASP Top 10 Hardening', 'Strict CSP & Anti-Clickjack', 'AES-256 & TLS 1.3', 'RBAC & Audit Logs'],
    metrics: { latency: '<2ms', availability: '100%', protocols: 'TLS 1.3 / OAuth2' },
    deliverables: ['Cybersecurity & CTF Audits', 'XSS / SQLi Sanitization', 'Role-Based Access Control']
  }
];

export default function TechSolutionsShowcase() {
  const [activeLayer, setActiveLayer] = useState(architectureLayers[0]);
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState(null);

  const runSimulation = () => {
    if (simulating) return;
    setSimulating(true);
    setSimStep(0);

    const steps = [0, 1, 2, 3, 4];
    steps.forEach((stepIndex, i) => {
      setTimeout(() => {
        setSimStep(stepIndex);
        setActiveLayer(architectureLayers[stepIndex]);
        if (i === steps.length - 1) {
          setTimeout(() => {
            setSimulating(false);
            setSimStep(null);
          }, 1200);
        }
      }, i * 900);
    });
  };

  return (
    <div className="tech-solutions-container">
      {/* Top Futuristic HUD Status Bar */}
      <div className="tech-hud-header">
        <div className="tech-hud-status">
          <span className="hud-beacon pulse-green"></span>
          <span className="hud-status-text">SYSTEM STATUS: ALL ARCHITECTURES OPERATIONAL</span>
        </div>
        <div className="tech-hud-metrics">
          <span className="hud-metric-item">
            <Activity size={14} className="hud-icon text-cyan" />
            <span>AVG LATENCY: <strong>14.2ms</strong></span>
          </span>
          <span className="hud-metric-item">
            <ShieldCheck size={14} className="hud-icon text-emerald" />
            <span>SECURITY LEVEL: <strong>ZERO-TRUST / HARDENED</strong></span>
          </span>
          <span className="hud-metric-item">
            <Zap size={14} className="hud-icon text-gold" />
            <span>UPTIME: <strong>99.99%</strong></span>
          </span>
        </div>
      </div>

      {/* Main Interactive Graphic Canvas / Pipeline */}
      <div className="tech-pipeline-graphic">
        <div className="pipeline-layers-bar">
          {architectureLayers.map((layer, index) => {
            const Icon = layer.icon;
            const isSelected = activeLayer.id === layer.id;
            const isSimActive = simStep === index;

            return (
              <React.Fragment key={layer.id}>
                <button
                  type="button"
                  className={`pipeline-node-btn ${isSelected ? 'active' : ''} ${isSimActive ? 'sim-active' : ''}`}
                  onClick={() => setActiveLayer(layer)}
                  style={{
                    '--node-color': layer.color,
                    '--node-glow': layer.glow
                  }}
                >
                  <div className="node-icon-wrapper">
                    <Icon size={24} />
                    {isSimActive && <span className="packet-ping"></span>}
                  </div>
                  <div className="node-info">
                    <span className="node-step">TIER {layer.number}</span>
                    <span className="node-title">{layer.tag}</span>
                  </div>
                </button>

                {index < architectureLayers.length - 1 && (
                  <div className={`pipeline-connector-stream ${simStep !== null && simStep >= index ? 'streaming' : ''}`}>
                    <div className="connector-line"></div>
                    <div className="connector-pulse"></div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Live Simulation Trigger */}
        <div className="pipeline-controls-bar">
          <button 
            type="button" 
            className={`btn-simulate ${simulating ? 'disabled' : ''}`}
            onClick={runSimulation}
            disabled={simulating}
          >
            <Play size={16} className={simulating ? 'spin-anim' : ''} />
            <span>{simulating ? `Simulating Packet Flow across Tier 0${simStep + 1}...` : 'Simulate Live Request Flow (End-to-End)'}</span>
          </button>
          <span className="simulation-hint">
            Click any tier above or hit simulate to trace complete request lifecycle
          </span>
        </div>
      </div>

      {/* Detailed Layer Inspection Card */}
      <div 
        className="tech-layer-detail-card"
        style={{
          borderLeftColor: activeLayer.color,
          boxShadow: `0 8px 30px ${activeLayer.glow}`
        }}
      >
        <div className="detail-card-header">
          <div className="detail-title-block">
            <span className="detail-tier-badge" style={{ background: activeLayer.color }}>
              TIER {activeLayer.number}
            </span>
            <h3 className="detail-title">{activeLayer.name}</h3>
          </div>
          <span className="detail-tag-pill" style={{ color: activeLayer.color, borderColor: activeLayer.color }}>
            {activeLayer.tag}
          </span>
        </div>

        <p className="detail-description">{activeLayer.summary}</p>

        <div className="detail-grid">
          {/* Tech Stack Chips */}
          <div className="detail-sub-block">
            <h4 className="detail-sub-title">
              <Code2 size={16} />
              <span>Core Tech Stack</span>
            </h4>
            <div className="detail-chips-row">
              {activeLayer.technologies.map((tech, i) => (
                <span key={i} className="detail-tech-chip">
                  <CheckCircle2 size={13} style={{ color: activeLayer.color }} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Industry Deliverables */}
          <div className="detail-sub-block">
            <h4 className="detail-sub-title">
              <Layers size={16} />
              <span>Industry Deliverables</span>
            </h4>
            <ul className="detail-deliverables-list">
              {activeLayer.deliverables.map((item, i) => (
                <li key={i}>
                  <ArrowRight size={14} style={{ color: activeLayer.color }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Telemetry Metrics */}
          <div className="detail-sub-block telemetry-block">
            <h4 className="detail-sub-title">
              <Activity size={16} />
              <span>Engineering Telemetry</span>
            </h4>
            <div className="telemetry-grid">
              <div className="telemetry-item">
                <span className="telemetry-label">Response Time</span>
                <span className="telemetry-val" style={{ color: activeLayer.color }}>{activeLayer.metrics.latency}</span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">Target Uptime</span>
                <span className="telemetry-val" style={{ color: activeLayer.color }}>{activeLayer.metrics.availability}</span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">Standards</span>
                <span className="telemetry-val text-white">{activeLayer.metrics.protocols}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
