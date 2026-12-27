// Copy lives here so edits do not require touching markup.
// Writing rule: never use em dashes in copy.

export const site = {
  name: 'Little Town Labs',
  url: 'https://littletownlabs.com',
  title: 'Little Town Labs | AI Governance & Data Leadership',
  description:
    'We help small and midsized businesses see where AI is being used, protect sensitive information and decide where AI can save their teams time.',
  xHandle: 'littletownlabs',
  partnerUrl: 'https://timelesstechs.com/',
  bookingLabel: 'Book a Discovery Call',
  bookingUrl: 'https://book.littletownlabs.com/',
  email: 'hello@littletownlabs.com',
  tagline: 'AI governance and fractional data leadership for businesses handling sensitive information.',
  serviceArea: 'We work with companies and organizations in the United States.',
};

export const nav = [
  { label: 'AI Assessment', href: '/#assessment' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Insights', href: '/#insights' },
  { label: 'About', href: '/#about' },
];

export const questions = [
  {
    path: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    title: 'Which AI tools are in use?',
    body: 'Check for apps, browser extensions and personal accounts outside the approved list.',
  },
  {
    path: 'M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6',
    title: 'Where does sensitive data go?',
    body: 'Trace how staff handle customer records, financial details and confidential documents.',
  },
  {
    path: 'M3 6h8m4 0h6M3 18h2m4 0h12M11 4h4v4h-4zM5 16h4v4H5z',
    title: 'Who sets the rules?',
    body: 'Give staff a clear way to request a new tool and know who can approve it.',
  },
  {
    path: 'M3 3v18h18M7 15l5-5 3 3 6-8m-6 0h6v6',
    title: 'Is AI worth the cost?',
    body: 'Compare time saved, rework and spending before expanding a promising use case.',
  },
];

export const process = [
  {
    title: 'Discover',
    body: 'Document the tools and accounts in scope using staff interviews and authorized records.',
  },
  {
    title: 'Assess',
    body: 'Trace sensitive fields and establish how long the work takes and where mistakes occur.',
  },
  {
    title: 'Govern',
    body: 'Agree on approved uses, who can make exceptions and which safeguards IT should apply.',
  },
  {
    title: 'Enable',
    body: 'Try a better workflow with approved data and compare results with the original process.',
  },
  {
    title: 'Advise',
    body: 'Review new findings, costs and decisions each month when ongoing support makes sense.',
  },
];

export const services = [
  {
    tag: '01 / Discover',
    title: 'AI risk assessment',
    body: 'Make an informed decision about a specific workflow. Take the findings back to your team or work with us on the next step.',
  },
  {
    tag: '02 / Implement',
    title: 'Governance and delivery',
    body: 'Set acceptable-use rules, put safeguards in place with IT and train staff. Run a small pilot with clear success measures and a handoff plan.',
  },
  {
    tag: '03 / Lead',
    title: 'Fractional AI and data leadership',
    body: 'Bring Gary into monthly decisions about AI tools, exceptions and spending. Expand into vendor oversight, reporting and data quality as your needs grow.',
  },
];

export const industries = [
  {
    title: 'Healthcare',
    body: 'Review how practice staff prepare reports and decide which patient details must stay out of AI tools.',
    href: '/healthcare/',
  },
  {
    title: 'Law firms',
    body: 'Set clear rules for summarizing documents and handling confidential case material.',
    href: '/legal/',
  },
  {
    title: 'Professional services',
    body: 'Help staff prepare proposals and client updates using approved tools and accounts.',
    href: '/small-business/',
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

export const education = [
  'M.S. in Information Technology, Information Security',
  'Master of Business Administration (M.B.A.)',
];

export const certifications = [
  'NIST AI RMF certified',
  'SAFe 6 POPM and SSM, SAFe AI certified',
  'Harvey certified: AI for Legal Basics and AI Analysis for Legal Workflows',
];

export const about = {
  eyebrow: 'About',
  title: 'Gary Brown, Founder',
  body: 'Gary brings more than 25 years in financial services data and analytics to Little Town Labs. He works directly with business leaders and their IT teams to decide what to approve, what to protect and how to measure results.',
  credentials: [...education, ...certifications],
};

export const contact = {
  title: "Tell us what you're working on",
  body: "Send a short note and we'll reply within one business day with next steps. Prefer to pick a time? Book a 30-minute consult instead.",
  bookingCta: { label: site.bookingLabel, href: site.bookingUrl },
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
    { label: 'Credentials & Experience', href: '/credentials/' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy', href: '/privacy' },
  ],
  copyright: '© 2026 Little Town Labs',
};
