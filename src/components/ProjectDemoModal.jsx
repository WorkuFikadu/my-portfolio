import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X, Play, ShieldCheck, CheckCircle2, AlertTriangle,
  Wallet, UserCheck, Building2, PackageCheck, ExternalLink
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

function PdmsInteractiveDemo() {
  const [role, setRole] = useState('Doctor');
  const [faydaId, setFaydaId] = useState('FIN-8492-1047');

  const records = {
    'FIN-8492-1047': {
      name: 'Abebe Tadesse',
      age: 34,
      bloodType: 'O+',
      facility: 'Jimma University Medical Center',
      diagnosis: 'Seasonal Bronchitis — Mild',
      prescription: 'Amoxicillin 500mg (7 days)',
      allergies: 'Penicillin-safe; No severe drug allergies'
    },
    'FIN-3920-6612': {
      name: 'Chaltu Gemechu',
      age: 28,
      bloodType: 'A+',
      facility: 'St. Paul Hospital, Addis Ababa',
      diagnosis: 'Routine Antenatal Follow-up',
      prescription: 'Folic Acid + Iron Supplement',
      allergies: 'Sulfa drugs (Contraindicated)'
    }
  };

  const patient = records[faydaId] || records['FIN-8492-1047'];

  return (
    <div className="demo-sandbox">
      <div className="demo-controls-row">
        <div>
          <span className="demo-label">Active RBAC Role</span>
          <div className="demo-pill-group">
            {['Doctor', 'Pharmacist', 'Admin'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`demo-pill-btn ${role === r ? 'active' : ''}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="demo-label">Fayda National ID</span>
          <div className="demo-pill-group">
            {Object.keys(records).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setFaydaId(id)}
                className={`demo-pill-btn ${faydaId === id ? 'active' : ''}`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="demo-output-card">
        <div className="demo-output-header">
          <UserCheck size={16} className="text-emerald" />
          <strong>{patient.name}</strong>
          <span className="demo-status-chip">Fayda Verified · {role} View</span>
        </div>
        <div className="demo-fields-grid">
          <div><span>Age / Blood:</span> <strong>{patient.age} yrs · {patient.bloodType}</strong></div>
          <div><span>Facility:</span> <strong>{patient.facility}</strong></div>
          <div>
            <span>Clinical Notes:</span>{' '}
            <strong>{role === 'Pharmacist' ? '[Restricted to Doctor]' : patient.diagnosis}</strong>
          </div>
          <div>
            <span>Prescription:</span>{' '}
            <strong>{role === 'Admin' ? '[Encrypted Clinical Payload]' : patient.prescription}</strong>
          </div>
          <div><span>Allergy Alert:</span> <strong className="text-amber">{patient.allergies}</strong></div>
        </div>
      </div>
    </div>
  );
}

function CbeBankingInteractiveDemo() {
  const [senderBal, setSenderBal] = useState(14500);
  const [receiverBal, setReceiverBal] = useState(3200);
  const [amount, setAmount] = useState(1250);
  const [statusLog, setStatusLog] = useState('ACID Transaction Lock Ready — Double-Spend Guard Armed');

  const handleTransfer = (isDuplicateTest = false) => {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) {
      setStatusLog('Rejected (400): Transfer amount must be greater than 0 ETB.');
      return;
    }
    if (isDuplicateTest) {
      setStatusLog(`Idempotency Blocked (409): Duplicate concurrent request for ${num.toLocaleString()} ETB rejected safely.`);
      return;
    }
    if (num > senderBal) {
      setStatusLog(`ACID Guard Rejected (422): Insufficient balance (${senderBal.toLocaleString()} ETB available).`);
      return;
    }
    setSenderBal((b) => b - num);
    setReceiverBal((b) => b + num);
    setStatusLog(`Committed (200): Atomic transfer of ${num.toLocaleString()} ETB verified & logged.`);
  };

  return (
    <div className="demo-sandbox">
      <div className="demo-wallets-pair">
        <div className="demo-wallet-box">
          <span>Sender Wallet (CBE-10004829)</span>
          <strong>{senderBal.toLocaleString()} ETB</strong>
        </div>
        <div className="demo-wallet-box">
          <span>Recipient Wallet (CBE-10009173)</span>
          <strong>{receiverBal.toLocaleString()} ETB</strong>
        </div>
      </div>

      <div className="demo-transfer-controls">
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Transfer amount in ETB"
        />
        <button type="button" className="btn btn-sm btn-primary" onClick={() => handleTransfer(false)}>
          <Wallet size={14} />
          <span>Execute Atomic Transfer</span>
        </button>
        <button type="button" className="btn btn-sm btn-outline" onClick={() => handleTransfer(true)}>
          <AlertTriangle size={14} />
          <span>Simulate Race / Double-Spend</span>
        </button>
      </div>

      <div className="demo-terminal-log">
        <CheckCircle2 size={14} className="text-emerald" />
        <span>{statusLog}</span>
      </div>
    </div>
  );
}

function KebeleInteractiveDemo() {
  const [query, setQuery] = useState('BOSA');
  const residents = [
    { id: 'BAK-2018-041', name: 'Tolasa Bekele', house: 'H-214', fayda: 'Synced', cert: 'Residence ID Active' },
    { id: 'BAK-2018-118', name: 'Mekdes Hailu', house: 'H-089', fayda: 'Synced', cert: 'Birth Certificate Issued' },
    { id: 'BAK-2018-203', name: 'Kedir Mohammed', house: 'H-302', fayda: 'Pending Review', cert: 'Clearance Queued' }
  ];

  const matches = residents.filter((r) =>
    r.id.toLowerCase().includes(query.toLowerCase()) ||
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    query.trim().toUpperCase() === 'BOSA'
  );

  return (
    <div className="demo-sandbox">
      <div className="demo-transfer-controls">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search resident name or BAK ID..."
          aria-label="Search kebele residents"
        />
      </div>
      <div className="demo-table-list">
        {matches.map((r) => (
          <div key={r.id} className="demo-table-row">
            <Building2 size={15} className="text-accent" />
            <strong>{r.name}</strong>
            <span>{r.id} · {r.house}</span>
            <span className="demo-status-chip">{r.fayda} · {r.cert}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BusaGonofaInteractiveDemo() {
  const [dispatched, setDispatched] = useState(false);
  return (
    <div className="demo-sandbox">
      <div className="demo-wallets-pair">
        <div className="demo-wallet-box">
          <span>Jimma Zone Hub Stock</span>
          <strong>{dispatched ? '1,850 Units' : '2,400 Units'}</strong>
        </div>
        <div className="demo-wallet-box">
          <span>Allocated to Priority Woredas</span>
          <strong>{dispatched ? '550 Units Dispatched' : '0 Units Dispatched'}</strong>
        </div>
      </div>
      <button
        type="button"
        className="btn btn-sm btn-primary"
        onClick={() => setDispatched((d) => !d)}
      >
        <PackageCheck size={15} />
        <span>{dispatched ? 'Reset Regional Batch' : 'Dispatch 550 Relief Units'}</span>
      </button>
    </div>
  );
}

export default function ProjectDemoModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const renderDemoSandbox = () => {
    switch (project.id) {
      case 'pdms':
        return <PdmsInteractiveDemo />;
      case 'cbe-digital-banking':
        return <CbeBankingInteractiveDemo />;
      case 'bosa-addis':
      case 'ifa-bula-kebele':
        return <KebeleInteractiveDemo />;
      case 'busa-gonofa-oromia':
        return <BusaGonofaInteractiveDemo />;
      default:
        return (
          <div className="demo-sandbox">
            <div className="demo-terminal-log">
              <ShieldCheck size={16} className="text-emerald" />
              <span>Interactive Architecture Blueprint — {project.techStack.join(' · ')}</span>
            </div>
            <ul className="case-study-features">
              {project.features.map((feat, i) => (
                <li key={i}>
                  <CheckCircle2 size={15} className="feature-check" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        );
    }
  };

  return createPortal(
    <div className="case-study-backdrop" onClick={onClose}>
      <div
        className="case-study-dialog card-glass"
        role="dialog"
        aria-modal="true"
        aria-label={`Interactive Preview: ${project.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="case-study-header">
          <div>
            <span className="project-category-tag">
              <Play size={12} /> Interactive Architecture Preview
            </span>
            <h3>{project.title}</h3>
          </div>
          <button
            type="button"
            className="case-study-close-btn"
            onClick={onClose}
            aria-label="Close interactive preview"
          >
            <X size={19} />
          </button>
        </div>

        <div className="case-study-body">
          <p className="case-study-overview">{project.description}</p>
          {renderDemoSandbox()}
        </div>

        <div className="case-study-footer">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <GithubIcon size={15} />
              <span>Inspect GitHub Repository</span>
              <ExternalLink size={13} />
            </a>
          )}
          <button type="button" onClick={onClose} className="btn btn-primary btn-sm">
            Done Exploring
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
