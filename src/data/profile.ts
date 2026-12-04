export type Category = 'Lean Six Sigma' | 'Automation' | 'Quality' | 'CX & Product'

export type Project = {
  index: string
  title: string
  subtitle: string
  description: string
  category: Category
  year: string
  kpis: { value: string; label: string }[]
  tags: string[]
}

export type Social = {
  label: string
  href: string
}

export type Role = {
  step: string
  title: string
  company: string
  period: string
  highlights: string[]
}

export type Credential = {
  name: string
  org: string
  detail?: string
  year: string
}

export type Principle = {
  title: string
  description: string
}

/**
 * Everything the site and the chatbot say comes from this file.
 * Update it here and the whole site follows.
 */
export const profile = {
  name: 'Vasanthakumar KM',
  role: 'Operations Program Manager',
  roleLong: 'Operations Program Manager · Digital Transformation Leader',
  tagline:
    '7+ years driving enterprise transformation at Amazon — $270M+ in business impact across 15+ global markets. I redesign the operating model, then stay until the numbers hold.',
  location: 'Dublin, Ireland',
  email: 'vasanthkm66@gmail.com',
  availability:
    'Open to Programme Manager, Business Analyst, and Transformation Consultant roles across Ireland and Europe. [[Available immediately]].',
  years: '7+',
  resume: '/Vasanthakumar-KM.pdf',
  philosophy:
    'I don’t improve processes. I redesign the [[conditions]] that make broken processes inevitable.',
  bio: [
    'I’m an Operations Program Manager and Digital Transformation Leader with 7+ years driving large-scale process improvement, change management, and operational excellence at Amazon — across [[15+ global marketplaces]].',
    'I combine [[Lean Six Sigma (Green Belt)]] rigour with [[Agile delivery]] discipline and human-centred change management to build programmes that outlast the project timeline. I completed an [[MSc in Digital Marketing & Analytics]] in Dublin in June 2026.',
    'I don’t just design the strategy — I [[own the project plan]], manage the stakeholders, and stay until the numbers hold.',
  ],
  skills: [
    'Lean Six Sigma',
    'DMAIC',
    'Value Stream Mapping',
    'FMEA',
    'Kaizen',
    'Agile / Scrum (PSM I)',
    'BRD & User Stories',
    'SQL',
    'Power BI',
    'Tableau',
    'AWS QuickSight',
    'GA4',
    'Operating Model Design',
    'AI & Automation Scoping',
    'AI Response Evaluation',
    'Prompt Design',
    'Change Management',
    'CX Strategy',
  ],
  stats: [
    { value: '$270M', label: 'business value delivered' },
    { value: '52K', label: 'hours saved / year' },
    { value: '50+', label: 'FTE capacity released' },
    { value: '15+', label: 'global markets' },
  ],
  impactHighlights: [
    '$129M revenue recovered',
    '$141M revenue safeguarded',
    '113K records normalised',
    '22+ automations delivered',
  ],
  markets: [
    'US',
    'UK',
    'DE',
    'JP',
    'IN',
    'FR',
    'IT',
    'ES',
    'AU',
    'CA',
    'MX',
    'SG',
    'AE',
    'BR',
    'NL',
  ],
  awards: [
    'Ace Achiever Award',
    'RBS Einstein Award — 20 FTE saved',
    'Extra Mile ×6',
    'First Among Equals ×15',
  ],
  principles: [
    {
      title: 'Strategic clarity before action',
      description:
        'Every initiative begins with a [[precise diagnosis]]. I translate [[ambiguous business pain]] into structured problem statements — BRDs, DMAIC charters, and acceptance criteria that align boardrooms with delivery teams.',
    },
    {
      title: 'Data-driven operating models',
      description:
        'Decisions without data are opinions. I architect [[real-time performance ecosystems]] — QuickSight, Tableau, Power BI — that convert [[operational noise]] into executive-grade intelligence.',
    },
    {
      title: 'Human-centred scale',
      description:
        'Automation that dehumanises fails. I design change programmes that bring people with them — through [[structured knowledge transfer]], stakeholder co-creation, and [[phased rollouts]] that build trust.',
    },
    {
      title: 'Permanence through control systems',
      description:
        'Improvements that revert were never improvements. I embed [[audit checkpoints]], FMEA frameworks, and [[control towers]] that make the new normal the only normal.',
    },
  ] satisfies Principle[],
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/vasanthakumar-km' },
    { label: 'GitHub', href: 'https://github.com/vasanthakumarkm' },
    { label: 'Email', href: 'mailto:vasanthkm66@gmail.com' },
  ] satisfies Social[],
  projects: [
    {
      index: '01',
      title: 'Business Process Optimisation',
      subtitle: 'NVA elimination · 96 associates · 8 global markets · full workflow redesign',
      description:
        'Led end-to-end workflow transformation for a Best-in-Class Analysis programme across US, India, Japan, and EU5. Applied [[Value Stream Mapping]] to eliminate [[100% of non-value-added steps]] and rebuilt the operating model, SOPs, and training for [[96 associates]].',
      category: 'Lean Six Sigma',
      year: '2022–2024',
      kpis: [
        { value: '260%', label: 'Productivity gain' },
        { value: '£498K', label: 'Annualised savings' },
        { value: '52K hrs', label: 'Saved per year' },
        { value: '27.6 FTE', label: 'Headcount avoidance' },
      ],
      tags: ['Lean Six Sigma', 'DMAIC', 'Value Stream Mapping', 'Process Design', 'Change Management'],
    },
    {
      index: '02',
      title: 'Catalog Data Quality Transformation',
      subtitle: '8.9K records · 10 markets · $141M revenue at risk',
      description:
        'Re-engineered validation and pricing workflows to address systemic data quality defects causing pricing rejections across 10 global markets, with [[$141M]] in inventory uncompetitive.',
      category: 'Quality',
      year: '2024',
      kpis: [
        { value: '$129M', label: 'Revenue recovered' },
        { value: '50%', label: 'Defect reduction' },
        { value: '8.9K', label: 'Records fixed' },
        { value: '10', label: 'Markets impacted' },
      ],
      tags: ['Root Cause Analysis', 'Process Redesign', 'Workflow Automation', 'Stakeholder Management'],
    },
    {
      index: '03',
      title: 'Bulk Defect Remediation Programme',
      subtitle: '36.2K records · 10 markets · 26.7K records fixed in one week',
      description:
        'Took ownership of a large-scale operational issue and revised SOPs for bulk remediation with mandatory validation checks. Fixed [[26.7K records]] in a single week and normalised [[113K records]] overall.',
      category: 'Quality',
      year: '2022',
      kpis: [
        { value: '113K', label: 'Records normalised' },
        { value: '26.7K', label: 'Fixed in one week' },
        { value: '36.2K', label: 'Scope of issue' },
        { value: '10', label: 'Markets covered' },
      ],
      tags: ['SOP Design', 'Quality Management', 'Root Cause Analysis', 'Operations Management'],
    },
    {
      index: '04',
      title: 'Process Automation & RPA Implementation',
      subtitle: '11 manual gaps closed · 15 markets automated · 8 hrs/week reporting eliminated',
      description:
        'Built [[RPA tools]] integrating two business applications and automated volume trend reporting across [[15 markets]] via ETL-to-dashboard pipelines.',
      category: 'Automation',
      year: '2020–2022',
      kpis: [
        { value: '50%', label: 'Processing time cut' },
        { value: '0 hrs', label: 'Weekly report time' },
        { value: '1.5 FTE', label: 'FTE avoidance' },
        { value: '15', label: 'Markets automated' },
      ],
      tags: ['RPA', 'Process Automation', 'Dashboarding', 'ETL', 'Lean Thinking'],
    },
    {
      index: '05',
      title: 'Customer Experience Optimisation Pilot',
      subtitle: '7M products · electronics category · $1B lifetime opportunity',
      description:
        'Conducted UX and conversion analysis of product detail pages benchmarked against six leading competitors, modelling a [[15% conversion improvement]] potential.',
      category: 'CX & Product',
      year: '2024',
      kpis: [
        { value: '$1B', label: 'Lifetime opportunity' },
        { value: '15%', label: 'Conversion uplift' },
        { value: '7M', label: 'Products in scope' },
        { value: '6', label: 'Competitors benchmarked' },
      ],
      tags: ['UX Analysis', 'Conversion Optimisation', 'CX Strategy', 'Data Analysis', 'Benchmarking'],
    },
    {
      index: '06',
      title: 'Machine Learning Model Validation',
      subtitle: 'Precision 92.42% → 99.5% · 2 global markets · weekly feedback loops',
      description:
        'Served as SPOC for validating [[ML model outputs]], using [[structured weekly feedback loops]] to improve prediction quality across two markets — reducing downstream errors significantly.',
      category: 'Quality',
      year: '2021',
      kpis: [
        { value: '99.5%', label: 'Final precision' },
        { value: '+7.1pp', label: 'Precision improvement' },
        { value: '778K', label: 'Records validated' },
        { value: '2', label: 'Markets covered' },
      ],
      tags: ['ML Validation', 'Quality Assurance', 'Stakeholder Management', 'Data Analysis'],
    },
    {
      index: '07',
      title: 'Backfill Process Redesign Pilot',
      subtitle: '20-person team · attribute-level assignment · 87% → 95% quality',
      description:
        'Shifted work allocation from item-level to [[attribute-level assignment]] and validated the model across eight associates before full rollout — delivering measurable quality and productivity gains.',
      category: 'Lean Six Sigma',
      year: '2021',
      kpis: [
        { value: '40%', label: 'Productivity improvement' },
        { value: '95%', label: 'Quality achieved' },
        { value: '20', label: 'Team size' },
        { value: '3', label: 'Attribute types piloted' },
      ],
      tags: ['Process Improvement', 'Pilot Design', 'Team Leadership', 'Quality Control'],
    },
    {
      index: '08',
      title: 'Operational Reporting Automation',
      subtitle: 'Multi-market dashboard · 8 hrs saved · turnaround reduced by one day',
      description:
        'Automated a manual recurring performance reporting process, connecting data sources to a [[multi-market dashboard]] with automated weekly distribution to leadership.',
      category: 'Automation',
      year: '2020',
      kpis: [
        { value: '8 hrs', label: 'Manual effort eliminated' },
        { value: '1 day', label: 'Turnaround reduction' },
        { value: '0.05 FTE', label: 'FTE saved' },
        { value: '15', label: 'Markets covered' },
      ],
      tags: ['Reporting Automation', 'Dashboarding', 'Data Visualisation', 'Operational Excellence'],
    },
    {
      index: '09',
      title: 'Market Performance & Quality Management',
      subtitle: '12 associates · 350 → 550 units/day · 14K units/week',
      description:
        'Managed IN and AU market operations, standardised issue categorisation, and ramped throughput [[from 350 to 550 units/day]] by improving operational discipline and work allocation.',
      category: 'Quality',
      year: '2021',
      kpis: [
        { value: '57%', label: 'Throughput increase' },
        { value: '14K+', label: 'Units per week' },
        { value: '12', label: 'Associates managed' },
        { value: '2', label: 'Markets (IN & AU)' },
      ],
      tags: ['Team Management', 'Productivity Improvement', 'Operations Management', 'Process Standardisation'],
    },
    {
      index: '10',
      title: 'Product Operations Standardisation',
      subtitle: '1.4M products · 12 team members · 120% productivity target achieved',
      description:
        'Owned operational performance for two markets, standardised quality controls across [[1.4M products]], and mentored 12 team members to consistently hit [[120% productivity]].',
      category: 'CX & Product',
      year: '2020',
      kpis: [
        { value: '1.4M', label: 'Products managed' },
        { value: '120%', label: 'Productivity achieved' },
        { value: '12', label: 'Team members managed' },
        { value: '2', label: 'Markets' },
      ],
      tags: ['Product Operations', 'Team Leadership', 'Coaching', 'Standardisation', 'Performance Management'],
    },
    {
      index: '11',
      title: 'AI + Lean Six Sigma DMAIC Playbook',
      subtitle: '5 DMAIC phases · 2 weeks → 3 days initiation time · open access',
      description:
        'Authored an open-source playbook mapping [[ChatGPT, Copilot, and Python automation]] across every DMAIC phase — including a reusable prompt-template library and a Python SPC control-chart generator.',
      category: 'Automation',
      year: '2025–2026',
      kpis: [
        { value: '2wk→3d', label: 'Initiation time cut' },
        { value: '5', label: 'DMAIC phases mapped' },
        { value: '15+', label: 'Prompt templates' },
        { value: '1', label: 'Python SPC script' },
      ],
      tags: ['Lean Six Sigma', 'DMAIC', 'ChatGPT & Copilot', 'Python Automation', 'Prompt Engineering'],
    },
  ] satisfies Project[],
  roles: [
    {
      step: 'S5',
      title: 'Senior AI Trainer — AI Model Evaluation & Quality',
      company: 'micro1 · AI Training & Evaluation',
      period: 'May 2026 – Present · Contract',
      highlights: [
        'Evaluate {{100+ AI-generated responses per week}} against structured rubrics covering accuracy, relevance, clarity, safety and instruction adherence.',
        'Develop and refine {{20+ prompts and test scenarios}} to assess model reasoning, edge cases and response quality.',
        'Deliver structured feedback and evidence-based error analysis to improve model output consistency.',
        'Maintain annotation quality and data integrity across {{5 key evaluation dimensions}}, ensuring alignment with project guidelines.',
        'Progressed from AI Trainer to Senior AI Trainer within {{5 months}}, taking on expanded evaluation, feedback and quality responsibilities.',
      ],
    },
    {
      step: 'S4',
      title: 'Career Transition — MSc Digital Marketing & Analytics',
      company: 'Upskilling · AI & Automation Projects',
      period: 'January 2025 – June 2026',
      highlights: [
        'Completed an MSc in Digital Marketing & Analytics (Jan 2025 – Jun 2026) to complement operations expertise with data-driven strategy skills.',
        'Built self-directed automation workflows using [[n8n and Apify]] for job-market intelligence and price-tracking engines.',
        'Authored an open-source [[AI + Lean Six Sigma DMAIC Playbook]] — cut project initiation time [[from two weeks to three days]].',
        'Version-controlled and deployed projects via GitHub.',
      ],
    },
    {
      step: 'S3',
      title: 'Program Lead — CX & Operations Transformation',
      company: 'Amazon · Global Operations · end-to-end programme ownership',
      period: 'April 2022 – December 2024',
      highlights: [
        'Directed end-to-end operating model redesign using Lean Six Sigma DMAIC — {{$464K}} annual cost savings.',
        'Orchestrated omnichannel transformation across 15+ markets, contributing to {{$129M}} revenue recovery.',
        'Championed AI and automation scoping — delivered {{52,000+ hours}} per year in efficiency gains.',
        'Acted as Scrum Master bridging operations and technology teams — {{50%}} defect reduction.',
      ],
    },
    {
      step: 'S2',
      title: 'Senior Analyst — CX & Process Excellence',
      company: 'Amazon · Customer Experience',
      period: 'March 2020 – April 2022',
      highlights: [
        'Led a 16-member cross-functional team to {{157%}} productivity improvement with a {{97%+}} defect-free rate.',
        'Implemented {{14 process automations}} delivering a {{45x}} productivity uplift in 12 months.',
        'Resolved service escalation across {{36,200 customer records}} and redesigned SOPs for systemic reliability.',
        'Architected Power BI and QuickSight dashboards for {{15 stakeholder groups}}.',
      ],
    },
    {
      step: 'S1',
      title: 'Analyst — CX & Operations',
      company: 'Amazon · Catalog & Operations',
      period: 'August 2017 – March 2020',
      highlights: [
        'Delivered 8 automation initiatives eliminating {{8+ hours per week}} of manual effort using SQL and VBA.',
        'Developed {{90+ process templates}} standardising delivery across a 30+ member team.',
        'Designed a knowledge-sharing framework that made onboarding {{100% faster}}.',
      ],
    },
  ] satisfies Role[],
  education: [
    {
      name: 'MSc Digital Marketing & Analytics',
      org: 'Dublin Business School, Ireland',
      detail: 'FinTech · Digital Banking CX · Data-Driven Strategy',
      year: 'Jan 2025 – Jun 2026',
    },
    {
      name: 'MBA — Marketing & Human Resource Management',
      org: 'Hindustan University, India',
      year: '2015–17',
    },
    {
      name: 'BCA — Computer Applications',
      org: 'The American College, India',
      year: '2012–15',
    },
  ] satisfies Credential[],
  certifications: [
    {
      name: 'Professional Scrum Master™ I (PSM I)',
      org: 'Scrum.org',
      year: '2024',
    },
    {
      name: 'ACES Lean Six Sigma Green Belt Practitioner',
      org: 'Amazon',
      detail: 'DMAIC · FMEA · Kaizen · Control Frameworks',
      year: '2024',
    },
    {
      name: 'Alteryx Designer Core',
      org: 'Alteryx',
      year: '2026',
    },
    {
      name: 'Career Essentials in Generative AI',
      org: 'Microsoft & LinkedIn',
      year: '2026',
    },
    {
      name: 'Foundations of Project Management',
      org: 'Google',
      year: '2025',
    },
    {
      name: 'Claude 101',
      org: 'Anthropic',
      year: '2026',
    },
  ] satisfies Credential[],
}

export type Profile = typeof profile
