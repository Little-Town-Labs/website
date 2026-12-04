// Copy lives here so edits do not require touching markup.
// Writing rule: never use em dashes in copy.

export const site = {
  name: 'Little Town Labs',
  url: 'https://littletownlabs.com',
  title: 'Little Town Labs | Safe AI for Small Business, Healthcare, and Legal',
  description:
    'We help small businesses, clinics, law firms, and growing companies put AI to work safely, with data protection, AI gateways, and agent memory.',
  partnerUrl: 'https://timelesstechs.com/',
  bookingUrl: 'https://book.littletownlabs.com/',
  email: 'hello@littletownlabs.com',
  tagline: 'De-identification, analytics, AI gateways, and AI implementation for regulated industries.',
  serviceArea: 'We work with companies and organizations in the United States.',
};

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Benchmarks', href: '/#benchmarks' },
  { label: 'Small business', href: '/small-business' },
  { label: 'Agent memory', href: '/agent-memory' },
  { label: 'About', href: '/#about' },
];

export type Segment = { t: string; pii?: boolean; masked?: boolean };

export const hero = {
  eyebrow: 'AI implementation // Data protection // Agent memory',
  title: 'Put AI to work in your business. Without putting your data at risk.',
  subhead:
    'We help small teams, clinics, law firms, and growing companies put AI to work in ways that save real time, protect sensitive information, and stay under your control.',
  primaryCta: { label: 'Book a consult', href: site.bookingUrl },
  secondaryCta: { label: 'See how we help', href: '#audiences' },
  promptIn: [
    { t: 'Summarize the visit for ' },
    { t: 'Maria Lopez', pii: true },
    { t: ', DOB ' },
    { t: '03/14/1961', pii: true },
    { t: ', MRN ' },
    { t: '00482913', pii: true },
  ] as Segment[],
  gatewayOut: [
    { t: 'Summarize the visit for ' },
    { t: '[PATIENT_1]', masked: true },
    { t: ', DOB ' },
    { t: '[DATE_1]', masked: true },
    { t: ', MRN ' },
    { t: '[ID_1]', masked: true },
  ] as Segment[],
  demoNote: '3 identifiers masked before the model saw them',
};

export const audiencesIntro = { eyebrow: 'Who we help', title: 'Find the right place to start' };

export const audiences = [
  {
    title: 'Small business',
    body: 'AI that saves your team hours, set up safely. We configure the tools, build the workflows, and keep them tuned.',
    link: { label: 'See how we help small teams', href: '/small-business' },
  },
  {
    title: 'Healthcare and legal',
    body: 'Use AI on sensitive data without exposing it. De-identification, governed AI gateways, and safe rollouts for regulated work.',
    link: { label: 'See our regulated-industry work', href: '/#industries' },
  },
  {
    title: 'Companies adding AI',
    body: 'A shared memory your agents can use and your company owns, running in your own environment.',
    link: { label: 'See agent memory', href: '/agent-memory' },
  },
];

export type IconName = 'shield' | 'gateway' | 'ai' | 'chart';

export const servicesIntro = {
  eyebrow: 'What we do',
  title: 'Turn sensitive data into insight, and keep it protected wherever AI touches it.',
};

export const services: { icon: IconName; title: string; body: string; bullets: string[] }[] = [
  {
    icon: 'shield',
    title: 'Data De-identification',
    body: 'Remove PHI and confidential client details from structured, semi-structured, and unstructured data so it can feed reporting, analytics, and AI.',
    bullets: [
      'Validation audits of your current process',
      'Pipelines built on Presidio and Philter',
      'Deploy in your environment or ours (Azure)',
      'Ongoing managed service',
    ],
  },
  {
    icon: 'gateway',
    title: 'AI Gateway Implementation',
    body: 'Put a single, governed front door in front of every model your teams use, with PII guardrails, access control, logging, and cost tracking. Vendor-neutral, on the platform that fits you.',
    bullets: [
      'LiteLLM proxy deployment and configuration',
      'Kong AI Gateway setup and policy design',
      'Portkey / Prisma AIRS AI Gateway implementation',
      'Prompt redaction before data leaves your network',
      'Grafana monitoring for usage, cost, and audit trails',
    ],
  },
  {
    icon: 'ai',
    title: 'AI Implementation',
    body: 'Roll out AI assistants and agents to real teams, with use cases, safeguards, test plans, and training built around how your people actually work.',
    bullets: [
      'Use case discovery and pilot design',
      'Safeguards for document systems and practice tools',
      'Self-hosted agent memory and knowledge bases (OpenViking)',
      'Governance aligned to the NIST AI RMF',
      'Staff training and adoption support',
    ],
  },
  {
    icon: 'chart',
    title: 'Data Analytics and Reporting',
    body: 'Turn operational data into reporting leaders trust, from modern data platforms and BI dashboards to privacy-safe HTML reports built on de-identified snapshots, with no live connection to your source systems.',
    bullets: [
      'Azure data platform design and build',
      'Power BI and Grafana dashboards and data models',
      'Privacy-safe HTML reporting (Observable Framework, Evidence, Quarto)',
      'Data quality, cleansing, and validation',
      'Process improvement analysis',
    ],
  },
];

export const protection = {
  title: 'Protection at rest and in flight',
  body: 'De-identification secures the data you store and analyze. The AI gateway secures what your people send to models. Together they close the gap most organizations leave open.',
  rows: [
    { label: 'At rest', steps: ['EHR / case files', 'De-identification pipeline', 'Dashboards and HTML reports'], highlight: 'ink' },
    { label: 'In flight', steps: ['Staff and apps', 'AI gateway with PII guardrails', 'Claude, OpenAI, Azure, others'], highlight: 'accent' },
  ] as { label: string; steps: string[]; highlight: 'ink' | 'accent' }[],
};

export const industriesIntro = { eyebrow: 'Who we serve', title: 'Built for regulated work' };

export const industries = [
  {
    title: 'Healthcare',
    body: 'Clinics, health systems, and health tech teams that need patient data for analytics and AI without putting PHI at risk.',
    bullets: [
      'HIPAA Safe Harbor and Expert Determination support',
      'EHR data (including eClinicalWorks) to Azure and Power BI',
      'Clinical note de-identification',
      'We sign BAAs',
    ],
    link: { label: 'Healthcare services', href: '/healthcare' },
  },
  {
    title: 'Legal',
    body: 'Law firms adopting AI that must protect privilege, client confidentiality, and sensitive case material.',
    bullets: [
      'Safe AI rollouts inside document management systems',
      'Redaction for discovery and protective orders',
      'Guardrails on what leaves the firm',
      'Practice management integrations',
    ],
    link: { label: 'Legal services', href: '/legal' },
  },
];

export const processTitle = 'How we work together';

export const process = [
  {
    tag: '01 // Validate',
    title: 'De-identification audit',
    body: 'We test your current process against synthetic data with known PHI and show you exactly what leaks and what gets over-redacted.',
  },
  {
    tag: '02 // Implement',
    title: 'Build and deploy',
    body: 'Pipelines, gateways, and AI tooling deployed in your environment, tested, documented, and handed over.',
  },
  {
    tag: '03 // Manage',
    title: 'Managed service',
    body: 'We monitor, tune, and re-validate over time so protection keeps pace with new data and new models.',
  },
];

export const benchmarks = {
  eyebrow: 'Benchmarks',
  title: "We measure de-identification. We don't just promise it.",
  body: 'Our test harness generates realistic synthetic clinical notes with tagged ground-truth PHI, then scores any de-identification tool on recall, precision, and F1.',
  link: { label: 'Read the benchmark report', href: '/benchmarks' },
  // Figures are Philter's published results on UCSF clinical notes, not results from our own harness.
  // Keep the source line attached to them. Do not invent numbers.
  metrics: [
    { value: '99.46%', label: 'Recall: PHI caught' },
    { value: '~78%', label: 'Precision: redactions correct' },
    { value: '94.36%', label: 'F2 score (recall-weighted)' },
  ],
  source:
    'Published Philter results on the UCSF test corpus. Precision is lower by design: the tool favors catching every identifier over avoiding over-redaction. Philter has de-identified 130M+ clinical notes at UCSF.',
};

export const about = {
  eyebrow: 'About',
  title: 'Gary Brown, Founder',
  photo: '/images/gary-profile.jpg',
  photoAlt: 'Portrait of Gary Brown, founder of Little Town Labs',
  body: 'Gary has spent more than 25 years in financial services data and analytics, one of the most regulated data environments there is. He founded Little Town Labs to bring that same discipline to healthcare and legal organizations adopting AI.',
  credentials: [
    'M.S. in Information Technology, Information Security',
    'Master of Business Administration (M.B.A.)',
    'NIST AI RMF certified',
    'SAFe 6 POPM and SSM, SAFe AI certified',
    'Harvey certified: AI for Legal Basics and AI Analysis for Legal Workflows',
  ],
};

export const contact = {
  title: "Tell us what you're working on",
  body: "Send a short note and we'll reply within one business day with next steps. Prefer to pick a time? Book a 30-minute consult instead.",
  bookingCta: { label: 'Book a consult', href: site.bookingUrl },
  phiNote: "Please don't include patient or client information in this form.",
  emailNote: 'Prefer email?',
  emailPhiNote: "Please don't email patient or client information.",
  industryPrompt: 'Select one',
  industries: ['Small business', 'Healthcare', 'Legal', 'Company adding AI', 'Other'],
};

export const footer = {
  links: [
    { label: 'AI for small business', href: '/small-business' },
    { label: 'Agent memory', href: '/agent-memory' },
    { label: 'Healthcare', href: '/healthcare' },
    { label: 'Legal', href: '/legal' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy', href: '/privacy' },
  ],
  copyright: '© 2026 Little Town Labs',
};
