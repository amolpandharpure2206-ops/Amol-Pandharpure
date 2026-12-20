export type EngagementDomain = 'all' | 'payments' | 'data' | 'govtech' | 'engineering';

export interface Engagement {
  id: string;
  featured?: boolean;
  domain: Exclude<EngagementDomain, 'all'>;
  domainLabel: string;
  period: string;
  title: string;
  roleTitle: string;
  roleLine: string;
  organization: string;
  client: string;
  location: string;
  summary: string;
  footerMeta: string;
  highlights: string[];
  governanceArtifacts: string[];
  tooling: string[];
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface CapabilityItem {
  id: string;
  iconName: 'network' | 'shield' | 'terminal' | 'sparkles';
  title: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  focus: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export const PORTRAIT_URL = `${import.meta.env.BASE_URL}assets/aistudio/amol-pandharpure_Photo_d902261f.jpg`;
export const RESUME_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/Amol_Pandharpure_Resume1_a3edd8d1.pdf`;

export const PROFILE = {
  monogram: 'AP',
  name: 'Amol Pandharpure',
  role: 'Senior Project Manager',
  credentialLine: 'PMP · SAFe 6 · CSM · GenAI Delivery',
  heroHeadline: 'Turning complex enterprise programs into predictable delivery.',
  heroLead:
    'Senior IT professional with 18+ years of experience in enterprise technology delivery, business applications, software engineering, and technical leadership—including 5+ years leading Project Management, Program Management, and Agile delivery across Payments, Financial Services, Data Engineering, Manufacturing, Utilities, and Government platforms.',
  portraitLocation: 'Pune, India · Global Delivery',
  portraitCaption: 'Client engagements across USA, UK, Germany, France, Singapore & Sri Lanka',
  email: 'amol.pandharpure2206@gmail.com',
  phoneDisplay: '+91 9890165653',
  phoneHref: '+919890165653',
  locationFooter: 'Pune, Maharashtra · India',
  connectHeadline: 'Open to Senior Program Leadership & Transformation Advisory.',
  connectBody:
    'Based in Pune, Maharashtra — partnering with global engineering and business teams across North America, Europe, and APAC.',
};

export const NAV_ITEMS = [
  { id: 'top', label: 'Home' },
  { id: 'engagements', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;

export const METRICS: MetricItem[] = [
  { value: '18+ Years', label: 'Enterprise IT & Program Leadership' },
  { value: '21-Member', label: 'Cross-Functional Data & BI Team Led' },
  { value: '6 Markets', label: 'USA, Germany, Singapore, Sri Lanka, France, UK' },
  { value: '6× Awards', label: 'Quarterly Spot Awards at NCS' },
];

export const DOMAIN_FILTERS: { id: EngagementDomain; label: string }[] = [
  { id: 'all', label: 'All Experience' },
  { id: 'payments', label: 'Payments' },
  { id: 'data', label: 'Data & Analytics' },
  { id: 'govtech', label: 'Enterprise & GovTech' },
  { id: 'engineering', label: 'Engineering & Tech Lead' },
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: 'american-express',
    featured: true,
    domain: 'payments',
    domainLabel: 'Payments',
    period: 'Nov 2025 – Aug 2026',
    title: 'American Express Payments',
    roleTitle: 'Sr. Specialist – Payments',
    roleLine: 'Sr. Specialist – Payments · Synechron – Fiserv',
    organization: 'Synechron – Fiserv',
    client: 'American Express',
    location: 'Global Payments Delivery',
    summary:
      'Directed a six-member squad across mobile, backend, APIs, and QA from estimation to operational handover. Introduced Generative AI-assisted workflows for meeting summaries, risk identification, and action tracking.',
    footerMeta: '6-Member Squad · Jira',
    highlights: [
      'Led end-to-end delivery of American Express payment features from requirement clarification and estimation through development, testing, release, and operational handover, aligning scope, priorities, and delivery milestones with business needs.',
      'Directed a six-member cross-functional squad across mobile, backend, API development, and QA; coordinated resource capacity, work ownership, dependencies, and delivery commitments across functional and technical contributors.',
      'Partnered with American Express stakeholders, product representatives, and engineering teams to refine requirements and acceptance criteria, resolve ambiguities, and build shared agreement on scope and timelines.',
      'Facilitated sprint planning, daily stand-ups, backlog refinement, sprint reviews, and retrospectives; surfaced impediments early and drove follow-up actions to maintain team focus and delivery momentum.',
      'Strengthened project governance by tracking risks, issues, defects, dependencies, and action items in Jira and communicating progress through weekly stakeholder updates to support timely decisions and release readiness.',
      'Introduced Generative AI-assisted workflows for meeting summaries, requirement notes, action tracking, and risk identification, helping streamline project documentation and routine reporting.',
      'Coordinated product, engineering, and QA teams to clarify acceptance criteria, resolve cross-team blockers, and address open actions throughout development and testing, ensuring release readiness and timely feature closure.',
    ],
    governanceArtifacts: [
      'Requirement Clarification & Estimation',
      'Weekly Stakeholder Updates',
      'Risk, Issue & Dependency Logs',
      'Operational Handover',
    ],
    tooling: ['Jira', 'Generative AI Workflows', 'Mobile, Backend, APIs & QA'],
  },
  {
    id: 'cummins-usa',
    featured: true,
    domain: 'data',
    domainLabel: 'Data & Analytics',
    period: 'Jan 2025 – Oct 2025',
    title: 'Cummins USA Data & Analytics',
    roleTitle: 'Project Manager',
    roleLine: 'Project Manager · KPIT Technologies',
    organization: 'KPIT Technologies',
    client: 'Cummins, USA',
    location: 'USA',
    summary:
      'Led a 21-member team across Data Engineering, Data Science, and Power BI. Established SOWs, RACI matrices, risk registers, and weekly executive status governance while supporting hiring and succession planning.',
    footerMeta: '21-Member Team · USA',
    highlights: [
      'Led a 21-member cross-functional team across Data Engineering, Data Science, and Power BI, aligning workstream scope, priorities, resource capacity, schedules, and delivery commitments.',
      'Owned coordination of enterprise development, support, and maintenance activities; served as the primary client interface for requirements, delivery expectations, technical alignment, and stakeholder communication.',
      'Connected workstream leads and technical teams to manage dependencies, resolve delivery issues, and secure timely decisions, keeping execution aligned with client priorities.',
      'Facilitated sprint planning, backlog refinement, capacity reviews, and issue-resolution discussions; monitored schedules, resources, risks, and progress using Jira and Microsoft Project.',
      'Established project governance through SOWs, project plans, risk registers, RACI matrices, defect trackers, design documents, and Weekly Status Reports, strengthening visibility of deliverables, ownership, risks, and corrective actions.',
      'Engaged with client stakeholders during client visits and regular reviews to understand concerns, address delivery gaps, and agree practical corrective actions with the team.',
      'Supported engineering team growth through candidate resume evaluation, technical interviews, performance reviews, promotion recommendations, and succession planning; contributed to proposal preparation in coordination with delivery stakeholders.',
    ],
    governanceArtifacts: [
      'SOWs & Project Plans',
      'RACI Matrices & Risk Registers',
      'Defect Trackers & Weekly Status Reports',
      'Hiring, Reviews & Succession Planning',
    ],
    tooling: ['Jira', 'Microsoft Project', 'Data Engineering', 'Data Science', 'Power BI'],
  },
  {
    id: 'ncs-ramis',
    featured: true,
    domain: 'govtech',
    domainLabel: 'Enterprise & GovTech',
    period: 'Sep 2019 – Nov 2023',
    title: 'RAMIS Tax & Energy Utilities',
    roleTitle: 'Technical Project Manager / Scrum Master',
    roleLine: 'Technical PM / Scrum Master · NCS',
    organization: 'NCS',
    client: 'Sembcorp, Senoko & RAMIS – Sri Lanka',
    location: 'Singapore & Sri Lanka',
    summary:
      'Led 12+ resources on Sri Lanka’s RAMIS government tax platform with on-site UAT coordination, alongside enterprise application delivery, FRC Cube support, and SLA governance for Sembcorp and Senoko in Singapore.',
    footerMeta: 'Singapore & Sri Lanka',
    highlights: [
      'Managed enterprise application development, support, and maintenance for Sembcorp and Senoko, coordinating incidents, changes, service requests, service priorities, and SLA-related actions with Singapore-based client stakeholders.',
      'Managed and coordinated resources supporting the FRC Cube application landscape, including the .NET-based Portal, Microsoft Dynamics CRM, and MECOMS (AX), aligning work allocation, issue resolution, and service activities across application teams.',
      'Led 12+ resources on RAMIS, a Sri Lankan government tax system, coordinating offshore delivery, client-side activities, and UAT; travelled to Sri Lanka to work directly with local users, clarify issues, and support acceptance activities.',
      'Organized sprint planning, backlog refinement, and capacity planning; coordinated Azure DevOps CI/CD activities, testing dependencies, and defect resolution across Functional, UAT, and Production environments.',
      'Worked with client, functional, and technical stakeholders to assess priorities, coordinate production fixes, and balance operational support with enhancement requests.',
      'Maintained project controls and governance artifacts including SOW, PSO, PWA, risk registers, RACI matrices, defect trackers, and Weekly Status Reports, supporting accountability, progress monitoring, and stakeholder visibility.',
      'Monitored incident and defect progress, escalated delivery risks, and coordinated owners and follow-ups to support service continuity across supported applications.',
      'Recognized with six Quarterly Spot Awards for contributions during the NCS tenure.',
    ],
    governanceArtifacts: [
      'SOW, PSO & PWA Controls',
      'Risk Registers & RACI Matrices',
      'SLA Governance & Defect Trackers',
      'Weekly Status Reports & On-Site UAT',
    ],
    tooling: ['.NET Portal', 'Microsoft Dynamics CRM', 'MECOMS (AX)', 'Azure DevOps CI/CD', 'OutSystems 11'],
  },
  {
    id: 'sapours-thinkhub',
    domain: 'govtech',
    domainLabel: 'Enterprise & GovTech',
    period: 'May 2024 – Jul 2024',
    title: 'thinkHub Delivery Engagement',
    roleTitle: 'Technical Project Manager / Scrum Master',
    roleLine: 'Technical PM / Scrum Master · Sapours Technologies',
    organization: 'Sapours Technologies',
    client: 'thinkHub, Germany',
    location: 'Germany',
    summary:
      'Coordinated project plans, schedules, delivery priorities, and Agile ceremonies for the thinkHub engagement, tracking risks, decisions, and actions in Jira and Microsoft Project.',
    footerMeta: 'thinkHub · Germany',
    highlights: [
      'Coordinated project plans, schedules, delivery priorities, and cross-functional contributors for the thinkHub engagement, aligning team execution with client expectations.',
      'Facilitated daily stand-ups, backlog discussions, sprint reviews, demos, and retrospectives; tracked risks, decisions, and actions in Jira and Microsoft Project to maintain delivery visibility.',
    ],
    governanceArtifacts: [
      'Project Plans & Schedules',
      'Risk, Decision & Action Logs',
      'Sprint Reviews & Demos',
    ],
    tooling: ['Jira', 'Microsoft Project', 'Agile / Scrum'],
  },
  {
    id: 'iniquus-motilal',
    domain: 'engineering',
    domainLabel: 'Engineering & Tech Lead',
    period: 'Dec 2017 – Aug 2019',
    title: 'Motilal Oswal Financial Services',
    roleTitle: 'Team Lead',
    roleLine: 'Team Lead · Iniquus IT Services',
    organization: 'Iniquus IT Services',
    client: 'Motilal Oswal',
    location: 'India',
    summary:
      'Led a .NET development team delivering ASP.NET, VB.NET, and SQL Server application changes; translated stakeholder requirements into technical design documents and oversaw code reviews and release quality.',
    footerMeta: '.NET Team Lead · Financial Services',
    highlights: [
      'Led a .NET development team delivering ASP.NET, VB.NET, and SQL Server application changes; coordinated task allocation, code reviews, integration, unit testing, debugging, and defect resolution to support release quality.',
      'Worked with stakeholders to gather requirements and translate them into technical design documents, helping developers maintain a shared understanding of scope and implementation.',
    ],
    governanceArtifacts: [
      'Technical Design Documents',
      'Task Allocation & Code Reviews',
      'Integration & Release Quality',
    ],
    tooling: ['ASP.NET', 'VB.NET', '.NET', 'SQL Server'],
  },
  {
    id: 'prosperasoft-ivision',
    domain: 'engineering',
    domainLabel: 'Engineering & Tech Lead',
    period: 'Aug 2016 – May 2017',
    title: 'iVision Enterprise Delivery',
    roleTitle: 'Team Lead',
    roleLine: 'Team Lead · Prosperasoft',
    organization: 'Prosperasoft',
    client: 'iVision, USA',
    location: 'USA',
    summary:
      'Led .NET and SQL Server development activities for the iVision engagement, assigning tasks, guiding technical design, and tracking team delivery through TFS.',
    footerMeta: 'TFS · USA',
    highlights: [
      'Led .NET and SQL Server development activities for the iVision engagement, assigning tasks, guiding technical design, and tracking progress through TFS to coordinate team delivery.',
    ],
    governanceArtifacts: [
      'Task Assignment',
      'Technical Design Guidance',
      'Delivery Progress Tracking',
    ],
    tooling: ['.NET', 'SQL Server', 'TFS'],
  },
  {
    id: 'atos-renault',
    domain: 'engineering',
    domainLabel: 'Engineering & Tech Lead',
    period: 'Mar 2014 – Dec 2015',
    title: 'Renault Automotive Platform',
    roleTitle: 'System Analyst',
    roleLine: 'System Analyst · Atos',
    organization: 'Atos',
    client: 'Renault, France',
    location: 'France',
    summary:
      'Analyzed client requirements and prepared solution design documents; developed .NET and SQL Server components and supported UAT, debugging, and deployment with project stakeholders.',
    footerMeta: 'Manufacturing · France',
    highlights: [
      'Analyzed client requirements and prepared solution design documents; developed .NET and SQL Server components and supported UAT, debugging, and deployment in coordination with project stakeholders.',
    ],
    governanceArtifacts: [
      'Requirement Analysis',
      'Solution Design Documents',
      'UAT & Deployment Support',
    ],
    tooling: ['.NET', 'SQL Server'],
  },
  {
    id: 'ies-senior-dev',
    domain: 'engineering',
    domainLabel: 'Engineering & Tech Lead',
    period: 'May 2013 – Nov 2013',
    title: 'Integrated Environmental Solutions',
    roleTitle: 'Senior Software Engineer',
    roleLine: 'Senior Software Engineer · Integrated Environmental Solutions',
    organization: 'Integrated Environmental Solutions',
    client: 'Enterprise Applications',
    location: 'India / Global',
    summary:
      'Contributed to requirements analysis, solution design, .NET development, debugging, and deployment across the full software development lifecycle.',
    footerMeta: '.NET · Full SDLC',
    highlights: [
      'Contributed to requirements analysis, solution design, .NET development, debugging, and deployment, collaborating with team members to deliver application changes through the SDLC.',
    ],
    governanceArtifacts: ['Requirements Analysis', 'Solution Design', 'SDLC Collaboration'],
    tooling: ['.NET'],
  },
  {
    id: 'cognizant-kc-icici',
    domain: 'engineering',
    domainLabel: 'Engineering & Tech Lead',
    period: 'Sep 2007 – Mar 2013',
    title: 'Kimberly-Clark & ICICI Lombard',
    roleTitle: 'Associate',
    roleLine: 'Associate · Cognizant',
    organization: 'Cognizant',
    client: 'Kimberly-Clark, ICICI Lombard',
    location: 'Global Enterprise Clients',
    summary:
      'Developed and maintained .NET / SQL Server enterprise applications while collaborating with analysts and testers on requirements documentation, testing, UAT, and production issue resolution.',
    footerMeta: '5.5 Years · Enterprise Clients',
    highlights: [
      'Developed and maintained .NET / SQL Server applications for enterprise clients; collaborated with analysts and testers on requirements documentation, testing, UAT, and production issue resolution.',
    ],
    governanceArtifacts: [
      'Requirements Documentation',
      'Testing & UAT Coordination',
      'Production Issue Resolution',
    ],
    tooling: ['.NET', 'SQL Server'],
  },
  {
    id: 'tech-mahindra-bt',
    domain: 'engineering',
    domainLabel: 'Engineering & Tech Lead',
    period: 'Sep 2006 – Sep 2007',
    title: 'British Telecom Engineering',
    roleTitle: 'Software Engineer',
    roleLine: 'Software Engineer · Tech Mahindra',
    organization: 'Tech Mahindra',
    client: 'British Telecom, UK',
    location: 'UK',
    summary:
      'Supported .NET application development for British Telecom, contributing to technical design, debugging, and deployment across the software development lifecycle.',
    footerMeta: 'Telecom · UK',
    highlights: [
      'Supported .NET application development for British Telecom, contributing to technical design, debugging, and deployment while coordinating with the team across the software development lifecycle.',
    ],
    governanceArtifacts: ['Technical Design', 'Debugging & Deployment', 'SDLC Coordination'],
    tooling: ['.NET'],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'agile-hybrid',
    iconName: 'network',
    title: 'Agile & Hybrid Delivery',
    description:
      'Agile, Scrum, SAFe, Waterfall / Hybrid execution, sprint planning, backlog grooming, release coordination, UAT, and production support.',
  },
  {
    id: 'governance-risk',
    iconName: 'shield',
    title: 'Governance & Risk Control',
    description:
      'SOWs, RACI matrices, risk registers, dependency management, defect & SLA coordination, hiring, performance reviews, and executive updates.',
  },
  {
    id: 'enterprise-stack',
    iconName: 'terminal',
    title: 'Enterprise Stack & Tooling',
    description:
      '.NET, C#, VB.NET, ASP.NET MVC, JavaScript, SQL Server, OutSystems 11, Jira, Microsoft Project, Azure DevOps, CI/CD, TFS, and Bitbucket.',
  },
  {
    id: 'ai-workflows',
    iconName: 'sparkles',
    title: 'AI-Enabled Workflows',
    description:
      'Generative AI, AI-assisted documentation, meeting summaries, action tracking, proactive risk identification, and workflow optimization.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ppm',
    category: 'Project & Program Management',
    skills:
      'End-to-End Delivery · Project Scope & Planning · Objectives and Deliverables · Project Schedules · Estimation · Resource & Capacity Planning · Risk / Issue Management · Change Management · Delivery Governance · Proposal Preparation · Lessons Learned',
  },
  {
    id: 'agile',
    category: 'Agile & Squad Delivery',
    skills:
      'Agile · Scrum · SAFe · Waterfall / Hybrid Delivery · Sprint Planning · Backlog Grooming · Daily Stand-ups · Sprint Reviews / Demos · Retrospectives · Release Planning · UAT · Deployment Coordination · Production Support',
  },
  {
    id: 'governance',
    category: 'Governance & Reporting',
    skills:
      'Stakeholder Management · Client Communication · Project Status Reviews · Weekly Status Reports · Project Health · SOW · Risk Registers · RACI · Dependency Management · Defect & SLA Coordination · Executive Updates · Hiring & Technical Interviews · Performance Reviews · Succession Planning',
  },
  {
    id: 'tech',
    category: 'Enterprise Applications & Tools',
    skills:
      '.NET · C# · VB.NET · ASP.NET MVC · JavaScript · Front-End Technologies · SQL Server · OutSystems 11 · Jira · Microsoft Project · Azure DevOps · CI/CD Coordination · TFS · Bitbucket',
  },
  {
    id: 'ai',
    category: 'AI-Enabled Delivery',
    skills:
      'Generative AI · AI-Assisted Documentation · Meeting Summaries · Action Tracking · Risk Identification · Workflow Optimization',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'pmp',
    title: 'Project Management Professional (PMP)',
    issuer: 'PMI',
    year: '2022',
    focus: 'Enterprise program governance, scope, schedule, risk, and stakeholder alignment.',
  },
  {
    id: 'genai-pm',
    title: 'Generative AI Overview for Project Managers',
    issuer: 'PMI',
    year: '2023',
    focus: 'Applying Generative AI to meeting synthesis, documentation, action tracking, and risk identification.',
  },
  {
    id: 'safe-6',
    title: 'SAFe 6 Agilist',
    issuer: 'Scaled Agile',
    year: '2023',
    focus: 'Coordinating multi-team Lean-Agile execution across large enterprise portfolios.',
  },
  {
    id: 'csm',
    title: 'Certified Scrum Master (CSM)',
    issuer: 'Scrum Alliance',
    year: '2021',
    focus: 'Sprint planning, backlog refinement, impediment removal, and servant leadership.',
  },
  {
    id: 'az-900',
    title: 'Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    year: '2023',
    focus: 'Cloud platform literacy supporting Azure DevOps, CI/CD, and enterprise architecture.',
  },
  {
    id: 'outsystems',
    title: 'Associate Reactive Developer',
    issuer: 'OutSystems',
    year: '2022',
    focus: 'Hands-on low-code reactive application delivery complementing enterprise .NET leadership.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mcm',
    degree: 'M.C.M. (Master in Computer Management)',
    institution: 'Pune University',
    year: '2001',
  },
  {
    id: 'bcom',
    degree: 'B.Com.',
    institution: 'Pune University',
    year: '1999',
  },
];

export const INQUIRY_TOPICS = [
  'Senior Program Leadership Role',
  'Digital Transformation Advisory',
  'Agile / Hybrid Delivery Governance',
  'General Leadership Inquiry',
] as const;
