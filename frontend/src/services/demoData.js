export const SAMPLE_REQUEST_INPUT = {
  projectName: 'B2B Onboarding Portal',
  clientName: 'Northstar Logistics',
  requirementsText: `Hi Alex,

We need a new self-serve onboarding portal for our enterprise freight partners. Right now our account managers spend 4+ hours manually collecting tax forms, insurance certificates, and API keys over email.

The portal should let new partners sign up, upload their compliance documents, and track approval status. We also want it to sync with our internal dashboard, though our engineering team hasn't finalized the webhook format yet. Ideally it looks clean and modern like Stripe's dashboard and works well on tablets for our warehouse leads.

We'd love to launch sometime in Q1 next year. Let us know what you need from us to get started!`,
};

export const NORTHSTAR_ANALYSIS = {
  completenessScore: 68,
  confirmed: [
    {
      id: 'c1',
      title: 'Self-serve partner registration',
      description: 'Enterprise freight partners can create accounts without manual account manager setup.',
    },
    {
      id: 'c2',
      title: 'Compliance document upload',
      description: 'Supports tax forms, insurance certificates, and API credential submission.',
    },
    {
      id: 'c3',
      title: 'Approval status tracking',
      description: 'Partners can view real-time verification progress in the portal.',
    },
    {
      id: 'c4',
      title: 'Tablet-ready responsive UI',
      description: 'Optimized for warehouse leads reviewing submissions on tablet devices.',
    },
    {
      id: 'c5',
      title: 'Q1 target launch window',
      description: 'Client aims to release the first version in Q1 2027.',
    },
  ],
  unclear: [
    {
      id: 'u1',
      title: 'Internal dashboard sync',
      description: 'Webhook payload schema and sync frequency (real-time vs. batch) are not yet finalized.',
    },
    {
      id: 'u2',
      title: 'Automated vs. manual approval',
      description: 'Unclear whether compliance docs require human review or automated expiry validation.',
    },
    {
      id: 'u3',
      title: '"Clean like Stripe" aesthetic',
      description: 'Need to confirm whether Northstar has existing brand guidelines or wants a new UI system.',
    },
    {
      id: 'u4',
      title: 'Q1 launch milestone',
      description: '"Sometime in Q1" spans 12 weeks; exact go-live date affects sprint capacity.',
    },
  ],
  missing: [
    {
      id: 'm1',
      title: 'Project budget range',
      description: 'No budget ceiling or fixed-bid vs. retainer preference specified.',
    },
    {
      id: 'm2',
      title: 'Authentication & SSO',
      description: 'Missing requirements for partner login (magic link, password, or SAML SSO).',
    },
    {
      id: 'm3',
      title: 'Security & SOC 2 compliance',
      description: 'Tax and insurance files are sensitive; encryption and retention rules are not stated.',
    },
    {
      id: 'm4',
      title: 'User roles & permissions',
      description: 'Unclear if multiple team members from one freight partner share one account.',
    },
    {
      id: 'm5',
      title: 'Success metrics',
      description: 'No target KPIs defined (e.g., reducing onboarding time from 4 hours to 20 minutes).',
    },
  ],
  clarificationQuestions: [
    {
      id: 'q1',
      question:
        'What authentication method should freight partners use to sign in (magic link, email/password, or SAML SSO)?',
      reason:
        'Determines identity provider scope, security architecture, and sprint effort for login flows.',
      category: 'Security & Access',
      resolved: false,
      resolvedNote: '',
    },
    {
      id: 'q2',
      question:
        'Does your internal dashboard require real-time webhook updates when a document is uploaded, or is a scheduled hourly sync acceptable?',
      reason:
        'Real-time webhooks require retry queues and signature verification, whereas batch sync simplifies backend delivery.',
      category: 'Integrations',
      resolved: false,
      resolvedNote: '',
    },
    {
      id: 'q3',
      question:
        'What is the target budget range and preferred billing structure (fixed milestone vs. monthly retainer) for Phase 1?',
      reason:
        'Aligns feature scope and automated document validation options with available funding.',
      category: 'Budget & Commercials',
      resolved: false,
      resolvedNote: '',
    },
    {
      id: 'q4',
      question:
        'Can multiple team members from a single freight partner access the same onboarding workspace with different permission levels?',
      reason:
        'Multi-user workspaces require role-based access control and team invitation flows.',
      category: 'Roles & Permissions',
      resolved: false,
      resolvedNote: '',
    },
    {
      id: 'q5',
      question:
        'Which tablet devices and browsers do your warehouse leads currently use on-site?',
      reason:
        'Ensures QA testing covers the exact viewport sizes and touch targets used in warehouses.',
      category: 'Device Compatibility',
      resolved: true,
      resolvedNote: 'Resolved · Confirmed iPadOS Safari',
    },
  ],
};

export const NORTHSTAR_BRIEF_SECTIONS = [
  {
    id: 'overview',
    title: '1. Project Overview',
    content:
      'Northstar Logistics is replacing its manual, email-based partner onboarding workflow with a dedicated self-serve web portal. Currently, account managers spend over four hours per partner collecting tax forms, insurance certificates, and API credentials. The new portal will centralize registration, compliance document submission, and real-time approval tracking.',
  },
  {
    id: 'objectives',
    title: '2. Project Objectives',
    content:
      '• Reduce average partner onboarding turnaround from 4+ hours of manual coordination to under 20 minutes of self-serve setup.\n• Eliminate compliance document loss and version confusion across email threads.\n• Provide operations and warehouse leads with immediate visibility into partner approval status.',
  },
  {
    id: 'audience',
    title: '3. Target Audience',
    content:
      '• Enterprise Freight Partners: Operations managers and compliance officers registering their organizations and uploading legal documents.\n• Northstar Account Managers: Internal reviewers verifying uploaded documents and triggering partner activation.\n• Warehouse Leads: Tablet-first internal staff checking partner readiness before scheduling freight handoffs.',
  },
  {
    id: 'scope',
    title: '4. Scope of Work',
    content:
      'Discovery, UX/UI design, frontend implementation, and backend integration for the Phase 1 B2B Onboarding Portal, covering partner registration, document vault, status tracker, and internal dashboard synchronization.',
  },
  {
    id: 'deliverables',
    title: '5. Deliverables',
    content:
      '• Interactive Figma prototype and component library\n• Responsive web application (desktop & tablet optimized)\n• Secure document upload & status tracking API integration\n• QA test suite and production deployment documentation',
  },
  {
    id: 'functional',
    title: '6. Functional Requirements',
    content:
      '• Self-serve account creation with email verification and organization profile setup.\n• Drag-and-drop upload for PDF/DOCX tax forms and insurance certificates with file size validation.\n• Step-by-step approval progress indicator (Submitted, Under Review, Action Required, Approved).\n• Outbound webhook or scheduled sync to Northstar’s internal operations dashboard.',
  },
  {
    id: 'design',
    title: '7. Design Requirements',
    content:
      'Clean, high-trust enterprise interface inspired by modern developer dashboards (clear typographic hierarchy, generous whitespace, tabular status indicators). Must support iPadOS Safari touch targets (minimum 44x44px) for warehouse leads.',
  },
  {
    id: 'timeline',
    title: '8. Timeline',
    content:
      'Target Q1 2027 launch (estimated 8-week delivery): Weeks 1–2 Discovery & UX Design, Weeks 3–6 Core Build & API Sync, Weeks 7–8 Tablet QA & Production Rollout.',
  },
  {
    id: 'budget',
    title: '9. Budget',
    content:
      'Pending client confirmation (estimated range $28,000 – $36,000 depending on real-time webhook complexity and SSO requirements).',
  },
  {
    id: 'assumptions',
    title: '10. Assumptions',
    content:
      '• Northstar’s engineering team will provide staging API endpoints and webhook schema by Week 2.\n• Compliance document approval remains a human-reviewed step in Phase 1.',
  },
  {
    id: 'exclusions',
    title: '11. Exclusions',
    content:
      '• Automated OCR parsing of tax forms or third-party background check integrations.\n• Native iOS/Android mobile apps (covered via responsive tablet web experience).',
  },
  {
    id: 'success',
    title: '12. Success Criteria',
    content:
      '• 85%+ of new freight partners complete onboarding without account manager email intervention.\n• Zero lost compliance documents during the first 60 days post-launch.\n• 100% pass rate on iPadOS Safari usability testing with warehouse leads.',
  },
];

export const INITIAL_DEMO_PROJECTS = [
  {
    id: 'b2b-onboarding-portal',
    projectName: 'B2B Onboarding Portal',
    clientName: 'Northstar Logistics',
    status: 'Brief Ready',
    statusVariant: 'status',
    lastUpdated: 'Dec 9, 2026',
    version: 'v1.2',
    actionLabel: 'Open Brief',
    actionRoute: '/generated-brief/b2b-onboarding-portal',
    requirementsText: SAMPLE_REQUEST_INPUT.requirementsText,
    analysis: NORTHSTAR_ANALYSIS,
    briefSections: NORTHSTAR_BRIEF_SECTIONS,
    isDemo: true,
  },
  {
    id: 'patient-intake-redesign',
    projectName: 'Patient Intake Redesign',
    clientName: 'Cedar Health Clinic',
    status: 'Clarifications',
    statusVariant: 'warning',
    lastUpdated: 'Dec 8, 2026',
    version: 'v1.0',
    actionLabel: 'Review Questions',
    actionRoute: '/clarification-questions/patient-intake-redesign',
    requirementsText:
      'We want to modernize our digital patient intake forms so patients can complete insurance verification and consent signatures on mobile before arriving at the clinic. Must integrate with our existing EHR scheduling queue.',
    analysis: {
      completenessScore: 62,
      confirmed: [
        {
          id: 'ch1',
          title: 'Mobile-first intake forms',
          description: 'Patients complete forms on personal smartphones prior to clinic arrival.',
        },
        {
          id: 'ch2',
          title: 'Insurance & consent capture',
          description: 'Includes insurance card photo upload and digital signature step.',
        },
        {
          id: 'ch3',
          title: 'EHR queue integration',
          description: 'Submitted intake data syncs into the clinic scheduling queue.',
        },
      ],
      unclear: [
        {
          id: 'chu1',
          title: 'EHR vendor API capabilities',
          description: 'Specific EHR platform (Athena, Epic, NextGen) and HL7/FHIR support unconfirmed.',
        },
        {
          id: 'chu2',
          title: 'Multi-language requirement',
          description: 'Unclear if Spanish or additional translations are needed for Phase 1.',
        },
      ],
      missing: [
        {
          id: 'chm1',
          title: 'HIPAA BAA & hosting rules',
          description: 'Compliance hosting boundaries and data retention policy not yet specified.',
        },
        {
          id: 'chm2',
          title: 'Target launch & budget',
          description: 'No target launch milestone or Phase 1 budget range provided.',
        },
      ],
      clarificationQuestions: [
        {
          id: 'chq1',
          question: 'Which EHR system does Cedar Health Clinic currently use, and does it expose HL7/FHIR APIs?',
          reason: 'Determines integration complexity and middleware needs.',
          category: 'Integrations',
          resolved: false,
          resolvedNote: '',
        },
        {
          id: 'chq2',
          question: 'Are Spanish or other localized intake form translations required at launch?',
          reason: 'Impacts form schema, validation messaging, and QA timeline.',
          category: 'Accessibility & Scope',
          resolved: false,
          resolvedNote: '',
        },
        {
          id: 'chq3',
          question: 'Do you require a signed HIPAA Business Associate Agreement (BAA) with the hosting provider?',
          reason: 'Dictates infrastructure selection and encryption compliance.',
          category: 'Security & Compliance',
          resolved: false,
          resolvedNote: '',
        },
      ],
    },
    briefSections: [
      {
        id: 'overview',
        title: '1. Project Overview',
        content:
          'Cedar Health Clinic aims to replace clipboard paper intake with a mobile-friendly pre-visit intake experience covering insurance capture, medical history, and consent signatures.',
      },
      {
        id: 'objectives',
        title: '2. Project Objectives',
        content:
          '• Cut waiting-room check-in delays by allowing patients to complete forms 24 hours ahead.\n• Reduce manual front-desk re-keying of insurance policy numbers.',
      },
      {
        id: 'scope',
        title: '3. Scope of Work',
        content:
          'Responsive patient intake web flow, insurance card upload, e-signature capture, and EHR sync adapter pending API confirmation.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'wholesale-ordering-app',
    projectName: 'Wholesale Ordering App',
    clientName: 'Verve Roasters',
    status: 'Completed',
    statusVariant: 'success',
    lastUpdated: 'Dec 5, 2026',
    version: 'v2.0',
    actionLabel: 'Open Brief',
    actionRoute: '/generated-brief/wholesale-ordering-app',
    requirementsText:
      'Create a B2B wholesale coffee ordering portal for cafe accounts with recurring standing orders, net-30 invoicing, and roast schedule visibility.',
    analysis: {
      completenessScore: 94,
      confirmed: [
        {
          id: 'vr1',
          title: 'Cafe partner catalog & standing orders',
          description: 'Wholesale accounts can reorder weekly roast allocations in two clicks.',
        },
        {
          id: 'vr2',
          title: 'Net-30 invoice billing',
          description: 'Approved accounts check out on Net-30 terms synced with QuickBooks.',
        },
        {
          id: 'vr3',
          title: 'Roast-day cutoff alerts',
          description: 'Displays next dispatch window and order cutoff countdown.',
        },
      ],
      unclear: [],
      missing: [
        {
          id: 'vrm1',
          title: 'Post-launch analytics tags',
          description: 'Confirm preferred event tracking tool before production deploy.',
        },
      ],
      clarificationQuestions: [
        {
          id: 'vrq1',
          question: 'Should weekly standing orders auto-charge or generate a draft invoice first?',
          reason: 'Clarifies accounting workflow in QuickBooks.',
          category: 'Billing',
          resolved: true,
          resolvedNote: 'Resolved · Draft invoice confirmed',
        },
      ],
    },
    briefSections: [
      {
        id: 'overview',
        title: '1. Project Overview',
        content:
          'Verve Roasters is launching a dedicated wholesale ordering portal for 140+ cafe and hospitality accounts, replacing manual spreadsheet orders.',
      },
      {
        id: 'objectives',
        title: '2. Project Objectives',
        content:
          '• Enable recurring standing orders and faster weekly reorders.\n• Automate Net-30 invoice sync with QuickBooks Online.',
      },
      {
        id: 'timeline',
        title: '3. Timeline & Sign-off',
        content: 'Signed off Dec 5, 2026 for a 6-week build sprint.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'saas-pricing-calculator',
    projectName: 'SaaS Pricing Calculator',
    clientName: 'Finley & Co.',
    status: 'Needs Review',
    statusVariant: 'warning',
    lastUpdated: 'Dec 3, 2026',
    version: 'v0.9',
    actionLabel: 'View Analysis',
    actionRoute: '/analysis-results/saas-pricing-calculator',
    requirementsText:
      'We want an interactive pricing calculator on our marketing site so enterprise prospects can estimate seat + usage costs and email themselves a PDF quote.',
    analysis: {
      completenessScore: 54,
      confirmed: [
        {
          id: 'fc1',
          title: 'Interactive seat + usage estimator',
          description: 'Prospects adjust team seats and monthly API volume sliders.',
        },
        {
          id: 'fc2',
          title: 'Email quote export',
          description: 'Generates a branded summary quote sent to the prospect email.',
        },
      ],
      unclear: [
        {
          id: 'fcu1',
          title: 'Volume discount tiers',
          description: 'Exact breakpoint percentages above 100 seats need finance sign-off.',
        },
      ],
      missing: [
        {
          id: 'fcm1',
          title: 'CRM lead routing',
          description: 'No HubSpot or Salesforce integration requirements specified.',
        },
        {
          id: 'fcm2',
          title: 'CMS embed target',
          description: 'Unclear if marketing site runs on Webflow, Next.js, or WordPress.',
        },
      ],
      clarificationQuestions: [
        {
          id: 'fcq1',
          question: 'Which CMS hosts your marketing site, and should quote submissions sync to HubSpot or Salesforce?',
          reason: 'Determines embed bundle format and CRM webhook setup.',
          category: 'Marketing Stack',
          resolved: false,
          resolvedNote: '',
        },
      ],
    },
    briefSections: [
      {
        id: 'overview',
        title: '1. Project Overview',
        content:
          'Finley & Co. needs an interactive seat and usage pricing calculator embedded into its marketing website with lead capture and downloadable quote summaries.',
      },
    ],
    isDemo: true,
  },
];

export const INITIAL_RECENT_ACTIVITY = [
  {
    id: 'act-1',
    text: 'Generated brief for',
    project: 'B2B Onboarding Portal',
    time: '2 hours ago',
    dotColor: 'bg-light-primary',
  },
  {
    id: 'act-2',
    text: 'Copied 5 clarification questions for',
    project: 'Cedar Health Clinic',
    time: 'Yesterday at 4:15 PM',
    dotColor: 'bg-warning',
  },
  {
    id: 'act-3',
    text: 'Exported PDF brief for',
    project: 'Wholesale Ordering App',
    time: 'Dec 5, 2026',
    dotColor: 'bg-success',
  },
];

export const DEMO_TEMPLATES = [
  {
    id: 'tpl-b2b-portal',
    name: 'B2B Client & Partner Portal',
    category: 'Web Application',
    estimatedSections: 12,
    description:
      'Structured brief template covering registration, role-based access, document workflows, and internal API sync.',
    projectName: 'Partner Onboarding Portal',
    clientName: 'Acme Logistics',
    requirementsText: SAMPLE_REQUEST_INPUT.requirementsText,
  },
  {
    id: 'tpl-saas-redesign',
    name: 'SaaS Product Redesign',
    category: 'UX/UI Redesign',
    estimatedSections: 12,
    description:
      'Captures core user flows, design system expectations, analytics baselines, and phased rollout criteria.',
    projectName: 'Analytics Dashboard Redesign',
    clientName: 'MetricFlow Inc.',
    requirementsText:
      'We need to redesign our core SaaS analytics dashboard. Customers struggle to build custom reports and export CSVs on mobile tablets. We want a cleaner layout, faster filter controls, and onboarding tooltips by Q2. Budget and design system tokens are still under discussion.',
  },
  {
    id: 'tpl-mvp-build',
    name: 'Product MVP Scoping',
    category: 'New Product',
    estimatedSections: 12,
    description:
      'Ideal for early-stage client ideas that need strict Phase 1 vs. Phase 2 exclusions and milestone clarity.',
    projectName: 'Booking Platform MVP',
    clientName: 'Harbor Studios',
    requirementsText:
      'Looking to build an MVP booking platform where independent instructors can list studio sessions, accept Stripe payments, and manage cancellations. We want email reminders and a clean admin view. Timeline target is 8 weeks.',
  },
  {
    id: 'tpl-ecommerce',
    name: 'E-Commerce Checkout & Catalog',
    category: 'E-Commerce',
    estimatedSections: 12,
    description:
      'Surfaces ERP/inventory sync gaps, payment gateways, shipping rules, and migration constraints early.',
    projectName: 'Wholesale Ordering Storefront',
    clientName: 'Loom & Co.',
    requirementsText:
      'We want to upgrade our wholesale storefront so boutique retailers can order seasonal collections with tiered pricing, minimum order quantities, and Net-30 invoicing synced to our inventory ERP.',
  },
];

/**
 * Generates a clearly-labelled Demo Mode analysis from user-entered requirements.
 * If input matches the Northstar sample, returns the canonical Northstar analysis.
 */
export function buildDemoAnalysis({ projectName, clientName, requirementsText, uploadedFileName }) {
  const normalized = (requirementsText || '').trim();
  const isNorthstarSample =
    projectName.trim().toLowerCase() === 'b2b onboarding portal' &&
    normalized.includes('enterprise freight partners');

  if (isNorthstarSample) {
    return {
      analysis: structuredClone(NORTHSTAR_ANALYSIS),
      briefSections: structuredClone(NORTHSTAR_BRIEF_SECTIONS),
    };
  }

  const lines = normalized
    .split(/\n+|(?<=[.!?])\s+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 18);

  const confirmed = lines.slice(0, 4).map((sentence, idx) => ({
    id: `c-${idx + 1}`,
    title: sentence.length > 52 ? `${sentence.slice(0, 49)}...` : sentence,
    description: sentence,
  }));

  if (confirmed.length === 0) {
    confirmed.push({
      id: 'c-1',
      title: 'Core project scope submitted',
      description: normalized || `Initial brief request for ${projectName}.`,
    });
  }

  const lower = normalized.toLowerCase();
  const unclear = [];
  const missing = [];
  const questions = [];

  if (!/(budget|\$|usd|retainer|fixed)/.test(lower)) {
    missing.push({
      id: 'm-budget',
      title: 'Project budget range',
      description: 'No budget ceiling or commercial model (fixed-price vs. retainer) was mentioned.',
    });
    questions.push({
      id: 'q-budget',
      question: `What target budget range and billing structure has ${clientName} allocated for Phase 1 of ${projectName}?`,
      reason: 'Aligns technical scope and third-party tooling choices with approved funding.',
      category: 'Budget & Commercials',
      resolved: false,
      resolvedNote: '',
    });
  }

  if (!/(auth|login|sso|oauth|password|magic link)/.test(lower)) {
    missing.push({
      id: 'm-auth',
      title: 'Authentication & user access',
      description: 'Sign-in flow, user roles, and permission boundaries are not specified.',
    });
    questions.push({
      id: 'q-auth',
      question: 'Which authentication methods and user permission roles are required at launch?',
      reason: 'Defines identity provider integration, RBAC scope, and security testing effort.',
      category: 'Security & Access',
      resolved: false,
      resolvedNote: '',
    });
  }

  if (!/(deadline|launch|week|month|q1|q2|q3|q4|timeline)/.test(lower)) {
    missing.push({
      id: 'm-timeline',
      title: 'Target launch timeline',
      description: 'No target go-live date or key milestone dates were provided.',
    });
    questions.push({
      id: 'q-timeline',
      question: 'Do you have a fixed launch deadline or key milestone dates we should plan sprints around?',
      reason: 'Determines team allocation and whether scope should be phased.',
      category: 'Timeline & Milestones',
      resolved: false,
      resolvedNote: '',
    });
  } else {
    unclear.push({
      id: 'u-timeline',
      title: 'Exact launch date confirmation',
      description: 'A general timeframe was noted, but exact UAT and go-live dates need sign-off.',
    });
  }

  if (/(sync|api|webhook|integrat|crm|erp|ehr|stripe)/.test(lower)) {
    unclear.push({
      id: 'u-integrations',
      title: 'External system integration contract',
      description: 'API documentation, rate limits, and sync frequency (real-time vs. batch) need confirmation.',
    });
    questions.push({
      id: 'q-integrations',
      question: 'Can your team share staging API/webhook documentation and confirm whether real-time or scheduled sync is expected?',
      reason: 'Integration contracts directly impact backend architecture and QA timelines.',
      category: 'Integrations',
      resolved: false,
      resolvedNote: '',
    });
  } else {
    missing.push({
      id: 'm-integrations',
      title: 'Third-party integrations',
      description: 'Unclear whether this project connects with existing CRMs, analytics, or internal tools.',
    });
  }

  if (!/(kpi|metric|success|goal|reduce|increase|%)/.test(lower)) {
    missing.push({
      id: 'm-kpis',
      title: 'Measurable success criteria',
      description: 'No quantitative KPIs or acceptance criteria were included in the notes.',
    });
    questions.push({
      id: 'q-kpis',
      question: `How will ${clientName} measure success 60 days after launching ${projectName}?`,
      reason: 'Establishes clear acceptance criteria before design and engineering begin.',
      category: 'Success Metrics',
      resolved: false,
      resolvedNote: '',
    });
  }

  if (unclear.length === 0) {
    unclear.push({
      id: 'u-brand',
      title: 'Design system & brand guidelines',
      description: 'Confirm whether existing brand assets or a fresh UI system should be used.',
    });
  }

  const totalChecks = confirmed.length + unclear.length + missing.length;
  const score = Math.max(
    35,
    Math.min(92, Math.round(((confirmed.length + unclear.length * 0.4) / Math.max(totalChecks, 1)) * 100))
  );

  const briefSections = [
    {
      id: 'overview',
      title: '1. Project Overview',
      content: `${clientName} is initiating ${projectName}. Based on the submitted client notes${
        uploadedFileName ? ` (${uploadedFileName})` : ''
      }: ${normalized.slice(0, 320)}${normalized.length > 320 ? '...' : ''}`,
    },
    {
      id: 'objectives',
      title: '2. Project Objectives',
      content: confirmed.map((item) => `• ${item.description}`).join('\n'),
    },
    {
      id: 'audience',
      title: '3. Target Audience',
      content: `• Primary users and internal stakeholders at ${clientName} (confirm exact user personas during kickoff).`,
    },
    {
      id: 'scope',
      title: '4. Scope of Work',
      content: `Discovery, UX/UI design, frontend implementation, and QA for Phase 1 of ${projectName}, resolving the ${missing.length} open scope items prior to build kickoff.`,
    },
    {
      id: 'deliverables',
      title: '5. Deliverables',
      content:
        '• UX wireframes & interactive prototype\n• Responsive web application\n• Integration setup & QA verification report',
    },
    {
      id: 'functional',
      title: '6. Functional Requirements',
      content: confirmed.map((item) => `• ${item.title}: ${item.description}`).join('\n'),
    },
    {
      id: 'design',
      title: '7. Design Requirements',
      content: 'Clean, accessible responsive interface supporting desktop, tablet, and mobile viewports.',
    },
    {
      id: 'timeline',
      title: '8. Timeline',
      content: 'Pending client confirmation on target launch date and milestone review cadence.',
    },
    {
      id: 'budget',
      title: '9. Budget',
      content: 'Pending client confirmation on approved Phase 1 budget and billing structure.',
    },
    {
      id: 'assumptions',
      title: '10. Assumptions',
      content: `• ${clientName} will review clarification questions within 3 business days.\n• Demo Mode Note: This draft was structured locally from your input because the backend AI endpoint is not yet connected.`,
    },
    {
      id: 'exclusions',
      title: '11. Exclusions',
      content: '• Out-of-scope features not confirmed in Phase 1 requirements.\n• Native mobile app distribution unless explicitly added.',
    },
    {
      id: 'success',
      title: '12. Success Criteria',
      content: '• All open clarification questions resolved prior to sprint 1.\n• Stakeholder sign-off on core user flows.',
    },
  ];

  return {
    analysis: {
      completenessScore: score,
      confirmed,
      unclear,
      missing,
      clarificationQuestions: questions,
    },
    briefSections,
  };
}
