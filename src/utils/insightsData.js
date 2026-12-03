export const ENGINEERING_INSIGHTS = [
  {
    id: 'npdms-fayda-architecture',
    title: "Architecting Ethiopia's NPDMS with Fayda National Digital ID",
    category: 'Healthcare & Systems',
    date: 'November 2026',
    readTime: '5 min read',
    summary:
      'How decoupled React + Node.js APIs, strict RBAC, and National Digital ID verification prevent fragmented hospital records across clinics.',
    tags: ['Fayda ID', 'RBAC', 'React.js', 'Node.js', 'Healthcare IT'],
    sections: [
      {
        heading: 'The Problem of Siloed Medical Records',
        body: 'In multi-clinic health ecosystems, paper folders and disconnected local databases force clinicians to repeat tests and lose allergy or prescription histories whenever a patient transfers between facilities.'
      },
      {
        heading: 'Identity-First Normalization',
        body: 'By anchoring patient lookups on verified Fayda National Digital ID tokens rather than free-text names or inconsistent phone numbers, duplicate patient profiles drop sharply while maintaining strict clinic-level authorization.'
      },
      {
        heading: 'Role-Based Clinical Segregation',
        body: 'Doctors, pharmacists, and hospital administrators operate through separate scoped JWT claims so diagnostic notes, dispensing logs, and audit trails are isolated by least privilege.'
      }
    ],
    codeSnippet: `// Scoped clinical route guard (NPDMS pattern)
export function requireClinicalRole(...allowedRoles) {
  return (req, res, next) => {
    const { role, facilityId, faydaVerified } = req.user || {};
    if (!faydaVerified || !allowedRoles.includes(role)) {
      return res.status(403).json({ error: 'Insufficient clinical privilege' });
    }
    req.auditScope = { role, facilityId };
    return next();
  };
}`,
    takeaways: [
      'Anchor patient identity on deterministic national ID tokens rather than mutable names.',
      'Separate clinical read/write scopes between physicians, pharmacists, and admins.',
      'Log every record access with timestamp, actor role, and facility identifier.'
    ]
  },
  {
    id: 'cbe-double-spending-prevention',
    title: 'Preventing Race Conditions & Double-Spending in Digital Wallets',
    category: 'Fintech & Security',
    date: 'October 2026',
    readTime: '4 min read',
    summary:
      'Engineering atomic ledger transfers, idempotency keys, and balance invariants inspired by CBE Birr and Telebirr payment flows.',
    tags: ['Fintech', 'ACID', 'Concurrency', 'Express.js', 'Idempotency'],
    sections: [
      {
        heading: 'Why Naive Balance Checks Fail Under Concurrency',
        body: 'Reading a wallet balance in one query and subtracting in a second query allows two simultaneous requests to pass the check and overdraft an account.'
      },
      {
        heading: 'Atomic Guards & Idempotency Keys',
        body: 'Combining conditional balance updates (`balance >= amount`) inside an ACID transaction with client-supplied idempotency keys ensures network retries never debit a sender twice.'
      },
      {
        heading: 'Append-Only Audit Ledgers',
        body: 'Instead of overwriting a single balance column without history, recording immutable debit/credit journal entries allows instant reconciliation and transparent customer statements.'
      }
    ],
    codeSnippet: `// Conditional atomic debit inside transaction
const updated = await Wallet.findOneAndUpdate(
  { accountId: senderId, balance: { $gte: amount } },
  { $inc: { balance: -amount } },
  { new: true, session }
);
if (!updated) {
  throw new Error('Insufficient funds or concurrent lock conflict');
}`,
    takeaways: [
      'Never rely on read-then-write balance validation outside an atomic transaction.',
      'Require idempotency keys on every P2P transfer and merchant checkout endpoint.',
      'Store an immutable ledger alongside cached balances for full auditability.'
    ]
  },
  {
    id: 'azure-keda-autoscaling',
    title: 'Event-Driven Cloud Scaling with Azure Container Apps & KEDA',
    category: 'Cloud & AI Infrastructure',
    date: 'November 2026',
    readTime: '4 min read',
    summary:
      'Key architectural takeaways from AI-200: managing zero-downtime traffic revisions and scaling microservices dynamically with KEDA triggers.',
    tags: ['Azure AI-200', 'Container Apps', 'KEDA', 'Autoscaling', 'DevOps'],
    sections: [
      {
        heading: 'Revisions & Zero-Downtime Traffic Splitting',
        body: 'Container App Revisions let engineering teams deploy a canary revision alongside production, route 10% of live traffic for telemetry validation, and roll back instantaneously if error rates spike.'
      },
      {
        heading: 'Event-Driven Scaling Beyond CPU Metrics',
        body: 'CPU percentages react too late for AI inference or webhook queues. KEDA scalers watch HTTP concurrency, queue depth, and event streams directly—spinning replicas from 0 to N on demand.'
      }
    ],
    codeSnippet: `scale:
  minReplicas: 1
  maxReplicas: 10
  rules:
    - name: http-concurrency-rule
      http:
        metadata:
          concurrentRequests: "25"`,
    takeaways: [
      'Use traffic-weighted revisions for safe progressive rollouts.',
      'Scale worker containers on queue length / concurrent requests rather than raw CPU.',
      'Right-size minimum replicas to balance cold-start latency against cloud spend.'
    ]
  },
  {
    id: 'kebele-digitization-ieee-ict4da',
    title: 'Digitizing Municipal Kebele Workflows & IEEE ICT4DA-2026 Insights',
    category: 'Public Sector & Research',
    date: '2026',
    readTime: '5 min read',
    summary:
      'Practical lessons from building Bosa Addis Kebele Management System and peer-reviewing 5 academic ICT4D papers.',
    tags: ['ICT4DA-2026', 'IEEE', 'Kebele ICT', 'MySQL', 'Research'],
    sections: [
      {
        heading: 'Designing for Real Municipal Constraints',
        body: 'Local kebele offices need fast resident lookup, household family linking, and resilient low-bandwidth performance—not heavy UI bloat that stalls on standard office desktops.'
      },
      {
        heading: 'Bridging Research & Field Deployment',
        body: 'Reviewing 5 research manuscripts for the 8th International Conference on ICT for Development for Africa (ICT4DA-2026) reinforced a clear principle: sustainable African ICT systems pair rigorous data validation with local-language usability.'
      }
    ],
    codeSnippet: `SELECT r.resident_id, r.full_name, h.house_number, r.national_id_status
FROM residents r
JOIN households h ON r.household_id = h.id
WHERE h.kebele_code = 'BOSA-ADDIS'
  AND r.national_id_number = ?;`,
    takeaways: [
      'Normalize household-to-resident schemas early to prevent duplicate registrations.',
      'Support multilingual interfaces (Afan Oromo, Amharic, English) for public adoption.',
      'Pair academic evaluation metrics with field-tested offline/low-bandwidth ergonomics.'
    ]
  }
];
