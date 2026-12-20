/**
 * All portfolio content lives here.
 * Update this file to change text, links, jobs, projects or skills —
 * the components read from it and never need to be touched for content edits.
 */
import {
  SiAmazonwebservices,
  SiAngular,
  SiClaude,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGooglegemini,
  SiKeycloak,
  SiNodedotjs,
  SiOpenai,
  SiMongodb,
  SiPosthog,
  SiPostgresql,
  SiPython,
  SiRazorpay,
  SiReact,
  SiReactivex,
  SiSpringboot,
  SiTypescript,
} from 'react-icons/si';
import { FaJava, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import {
  LuCalendar,
  LuClapperboard,
  LuHeartPulse,
  LuLayoutDashboard,
  LuMail,
  LuMapPin,
  LuMonitor,
  LuNetwork,
  LuServer,
  LuShieldCheck,
  LuShoppingCart,
  LuSparkles,
  LuUserCog,
} from 'react-icons/lu';

import resume from '../assets/AmpoluDileepKumar_Resume.pdf';
import profileImage from '../assets/profile.jpeg';
import { formatPeriod, yearsWorked } from './dates';

/**
 * Employment dates (YYYY-MM; leave out `end` for the current job).
 * The date ranges on the timeline and the "years of experience" figure are worked out from these.
 */
const JOBS = {
  dimensionleap: { start: '2025-04' },
  brane: { start: '2022-11', end: '2025-02' },
};

const YEARS = `${yearsWorked(Object.values(JOBS))}+`;

export const profile = {
  firstName: 'Dileep',
  fullName: 'Ampolu Dileep Kumar',
  initials: 'AD',
  title: 'Forward Deployed AI Engineer',
  company: 'Dimensionleap Technologies',
  location: 'India',
  yearsExperience: YEARS,
  email: 'ampoludileepkumar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ampolu-dileep-kumar-a80381191/',
  github: 'https://github.com/Dileep7421',
  resume,
  resumeFileName: 'AmpoluDileepKumar_Resume.pdf',
  image: profileImage,
  available: true,
  roles: [
    'Forward Deployed AI Engineer',
    'Full-Stack Engineer',
    'Java & Spring Boot Developer',
    'Angular Developer',
    'AI Platform Engineer',
  ],
  intro: `I build AI-powered products, single sign-on, and credit and payment systems that are fast, secure and pleasant to use, drawing on ${YEARS} years of full-stack work across Java, Spring Boot, Angular and Python.`,
};

/**
 * Contact form delivery (https://web3forms.com).
 * Paste the access key Web3Forms emailed you. It is meant to be public, so it is safe to keep here.
 * Messages go to the email address the key was created with.
 * While this is empty, the form falls back to opening the visitor's email app.
 */
export const contactForm = {
  web3formsKey: '',
};

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'Email', href: `mailto:${profile.email}`, icon: LuMail },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/* ---------------------------------- About --------------------------------- */

export const about = {
  paragraphs: [
    'I’m a Forward Deployed AI Engineer at Dimensionleap, building reliable, user-friendly products end to end — Angular front ends, Java and Spring Boot microservices, and Python AI services. Right now I’m building Kraftflix, an AI platform for film and advertising creators, where I own single sign-on, access control, credits, payments and AI model management.',
    'I’ve shipped production front ends and backend services with a focus on maintainable code, automated testing and on-time delivery, working directly with product teams and clients to turn requirements into working software.',
  ],
  focus: ['Java & Spring Boot', 'Angular', 'Python AI services', 'SSO & Access Control', 'Payments & Billing', 'Microservices'],
  stats: [
    { value: 130, prefix: '~', label: 'PRs merged on Kraftflix' },
    { value: 3, label: 'Products shipped on one platform' },
    { value: 5, label: 'AI providers integrated' },
  ],
  current: {
    role: 'Forward Deployed AI Engineer',
    company: 'Dimensionleap Technologies',
    description:
      'Building Kraftflix, an AI platform for film and advertising creators, across Angular, Spring Boot microservices and Python AI services.',
    products: ['Kraftflix', 'Spotlight', 'Blueprint'],
  },
  capabilities: [
    {
      title: 'Backend & microservices',
      desc: 'Java 21 and Spring Boot services behind an API gateway, with clean REST APIs and versioned database migrations.',
      icon: LuServer,
      tags: ['Spring Boot', 'PostgreSQL', 'Flyway'],
    },
    {
      title: 'Front-end engineering',
      desc: 'Fast, responsive Angular and React apps with consistent design systems and attention to detail.',
      icon: LuMonitor,
      tags: ['Angular', 'TypeScript', 'RxJS'],
    },
    {
      title: 'AI integration',
      desc: 'Python AI services wired to OpenAI, Claude, Gemini, Bedrock and Runway, with streaming and runtime model switching.',
      icon: LuSparkles,
      tags: ['FastAPI', 'SSE', 'Bedrock'],
    },
    {
      title: 'Identity, billing & payments',
      desc: 'Single sign-on, role-based access, credit ledgers and payment flows that teams and customers can trust.',
      icon: LuShieldCheck,
      tags: ['Keycloak', 'OIDC', 'Razorpay'],
    },
  ],
};

/* ---------------------------------- Stack --------------------------------- */

// The core stack, each with where it has been used in production (no self-ratings)
export const skills = [
  {
    name: 'Java',
    icon: FaJava,
    color: '#f89820',
    note: 'Backend services, from REST APIs to scheduled jobs',
    usedIn: ['Kraftflix', 'AesthatiQ', 'Brane'],
  },
  {
    name: 'Spring Boot',
    icon: SiSpringboot,
    color: '#6db33f',
    note: 'Microservices, Spring Security and the API gateway',
    usedIn: ['Kraftflix', 'AesthatiQ', 'Brane'],
  },
  {
    name: 'Angular',
    icon: SiAngular,
    color: '#dd0031',
    note: 'Product front ends and admin portals',
    usedIn: ['Kraftflix', 'Brane', 'Freelance'],
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    color: '#3178c6',
    note: 'Type-safe code across every Angular app',
    usedIn: ['Kraftflix', 'Brane'],
  },
  {
    name: 'Python',
    icon: SiPython,
    color: '#4b8bbe',
    note: 'FastAPI AI services calling five model providers',
    usedIn: ['Kraftflix'],
  },
  {
    name: 'PostgreSQL',
    icon: SiPostgresql,
    color: '#5a8dee',
    note: 'Relational data with Flyway-versioned migrations',
    usedIn: ['Kraftflix', 'AesthatiQ'],
  },
  {
    name: 'Keycloak',
    icon: SiKeycloak,
    color: '#00b8e3',
    note: 'Single sign-on and OpenID Connect across three apps',
    usedIn: ['Kraftflix'],
  },
  {
    name: 'Docker',
    icon: SiDocker,
    color: '#2496ed',
    note: 'Containerised services from local to production',
    usedIn: ['Kraftflix'],
  },
];

export const toolbox = [
  {
    category: 'Backend',
    items: ['Java 21', 'Spring Boot 3', 'Spring Security', 'Spring Cloud Gateway', 'Python / FastAPI', 'REST APIs', 'Microservices', 'PostgreSQL', 'MongoDB', 'Flyway', 'WebSockets', 'Node.js'],
  },
  {
    category: 'Frontend',
    items: ['Angular (signals)', 'React', 'TypeScript', 'JavaScript', 'RxJS', 'Angular Material', 'Vitest', 'HTML', 'CSS / SCSS'],
  },
  {
    category: 'AI & Integrations',
    items: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'AWS Bedrock', 'Runway', 'Server-sent events', 'Razorpay', 'PayU', 'Agora Video SDK', 'PostHog'],
  },
  {
    category: 'Security & DevOps',
    items: ['Keycloak', 'OAuth 2.0 / OIDC', 'JWT', 'Docker', 'Docker Compose', 'Git & GitHub', 'Jenkins', 'CI/CD', 'JUnit', 'Agile / Scrum', 'Claude Code'],
  },
];

export const marquee = [
  { name: 'Java', icon: FaJava },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'Angular', icon: SiAngular },
  { name: 'Python', icon: SiPython },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Keycloak', icon: SiKeycloak },
  { name: 'Docker', icon: SiDocker },
  { name: 'OpenAI', icon: SiOpenai },
  { name: 'Claude', icon: SiClaude },
  { name: 'Gemini', icon: SiGooglegemini },
  { name: 'AWS Bedrock', icon: SiAmazonwebservices },
  { name: 'PostHog', icon: SiPosthog },
  { name: 'Razorpay', icon: SiRazorpay },
  { name: 'React', icon: SiReact },
  { name: 'RxJS', icon: SiReactivex },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Git', icon: SiGit },
];

/* ------------------------------- Experience ------------------------------- */

export const experience = [
  {
    company: 'Dimensionleap Technologies Pvt Ltd',
    shortCompany: 'Dimensionleap',
    role: 'Forward Deployed AI Engineer',
    period: formatPeriod(JOBS.dimensionleap),
    current: !JOBS.dimensionleap.end,
    location: 'Hyderabad, India',
    summary:
      'I build Kraftflix, Dimensionleap’s AI platform for film and advertising creators, across Angular front ends, Java / Spring Boot microservices and Python AI services. I own the platform-wide features every app depends on: single sign-on, role-based access, credits and billing, payments, AI model management and product analytics.',
    metrics: {
      caption: 'May – Dec 2026',
      items: [
        { value: '~200', label: 'Commits' },
        { value: '~130', label: 'PRs merged' },
        { value: '12', label: 'Repositories' },
        { value: '3', label: 'Products' },
      ],
    },
    highlights: [
      'Built single sign-on with Keycloak and OpenID Connect: users sign in once at Kraftflix and open Spotlight and Blueprint through cross-app deep links without signing in again, with every request routed through a Spring Cloud API Gateway.',
      'Built the credits and billing system: reserve-then-settle billing for AI usage, a per-product credit ledger, seat purchases through Razorpay, coupon codes and a free-tier credit grant.',
      'Built an admin portal that lets non-engineers edit AI prompts and switch AI models (OpenAI, Claude, Gemini, AWS Bedrock, Runway) per flow, with no redeploy.',
      'Built role-based access control down to the section level, OAuth scopes per product, and personal workspaces alongside organisation workspaces.',
      'Built Story Analysis in Spotlight, streaming AI-generated reports to the browser with server-sent events.',
      'Built project export and import between UAT and production, with collision-safe ID rewriting and transactional rollback using savepoints.',
      'Integrated PostHog analytics across all three apps and built 8 product-usage dashboards.',
      'Built email verification with one-time passwords, a password-reset flow, and a scheduled job (ShedLock) that emails alerts when an AI provider account runs low on credit.',
      'Reviewed and merged teammates’ pull requests, wrote Flyway migrations, and fixed production issues across local, UAT and production environments.',
      'Also at Dimensionleap: built pharmacy, inventory and payment workflows for AesthatiQ, a healthcare platform, with PayU payments, Agora video consultations, WebSockets, PostgreSQL and MongoDB.',
    ],
    tech: ['Angular', 'TypeScript', 'Java 21', 'Spring Boot', 'Spring Cloud Gateway', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Flyway', 'Keycloak', 'Razorpay', 'AWS Bedrock', 'PostHog', 'Docker'],
  },
  {
    company: 'Brane Enterprise Pvt Ltd',
    shortCompany: 'Brane Enterprise',
    role: 'Front-End & Back-End Developer',
    period: formatPeriod(JOBS.brane),
    current: !JOBS.brane.end,
    location: 'Hyderabad, India',
    summary:
      'Worked across the full software development lifecycle, from client requirements and design through development, integration, testing and deployment, in Agile teams.',
    highlights: [
      'Led development of multiple single-page applications, owning their user experience and performance.',
      'Improved application performance by 30% through optimisation and refactoring.',
      'Integrated complex REST APIs between Angular front ends and Spring Boot back ends.',
      'Contributed to the application architecture, improving maintainability and scalability.',
      'Built responsive, user-friendly UI components across these applications.',
      'Worked closely with design and backend teams to deliver complete, user-centred features.',
      'Managed project repositories in Git and streamlined the team’s workflow.',
      'Reviewed code and gave constructive feedback to uphold quality standards.',
    ],
    tech: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML', 'CSS', 'Java', 'REST APIs', 'Git'],
  },
];

/* -------------------------------- Projects -------------------------------- */

export const projects = [
  {
    name: 'Kraftflix',
    featured: true,
    diagram: 'kraftflix',
    tagline: 'AI Platform for Film & Ad Creators',
    category: 'AI Platform · Full-Stack',
    icon: LuClapperboard,
    color: '#fbbf24',
    metric: '3 products · 12 repos · ~130 PRs merged',
    summary:
      'An AI platform for film and advertising creators: three products sharing one identity, credit and billing layer — Kraftflix (the hub), Spotlight (AI story development) and Blueprint (production management).',
    stats: [
      { value: '3', label: 'Products on one platform' },
      { value: '5', label: 'AI providers integrated' },
      { value: '19', label: 'AI prompts made editable' },
      { value: '8', label: 'Analytics dashboards' },
    ],
    modules: [
      {
        name: 'Kraftflix',
        short: 'Sign-in hub: SSO, workspaces, credits and payments',
        desc: 'The hub where users sign in once and open Spotlight and Blueprint, plus organisation and personal workspaces, subscription plans, the credit wallet, payments, and the admin portal that controls AI models and prompts.',
      },
      {
        name: 'Spotlight',
        short: 'AI story development for films and ads',
        desc: 'AI-assisted story development for films and ads: story, treatment, bound script, pitch deck, storyboards, visual assets, video generation and story analysis.',
      },
      {
        name: 'Blueprint',
        short: 'AI-assisted film production management',
        desc: 'Film production management: script breakdown, scenes, tasks, scheduling and team activity, with AI assistance in every module.',
      },
    ],
    architecture: ['Angular apps', 'Spring Cloud Gateway', 'Spring Boot services', 'Python AI services'],
    architectureNote: 'Keycloak for identity · PostgreSQL with Flyway migrations · Docker for every service',
    details: [
      'Single sign-on with Keycloak and OpenID Connect: users sign in once at Kraftflix and move into Spotlight and Blueprint through cross-app deep links. Fixed a sign-in failure caused by session cookies clashing between environments.',
      'Kraftflix admin portal with platform-admin and application-admin roles. Made all 19 Spotlight AI prompts database-driven, so the content team edits them without a redeploy.',
      'AI model assignment for every Spotlight flow and Blueprint module, with bulk assignment and per-model endpoint overrides.',
      'Integrated OpenAI, Anthropic Claude, Google Gemini, Runway and AWS Bedrock, including hand-written AWS Signature V4 request signing for Bedrock.',
      'Reserve-then-settle credit billing for AI features, with holds sized per module and a credit ledger attributed to each product.',
      'Seat management and paid seat purchases through Razorpay, a payment-access policy, coupon codes, a free-tier credit grant, and admin tools for top-ups and plan changes with full history.',
      'Role-based access control with section-level and designation-based permissions, OAuth scopes per product and personal workspaces. Fixed a race condition that could create duplicate projects.',
      'Email verification with a 6-digit one-time password, and a token-based forgot-password and reset flow.',
      'Spotlight script and brief upload, pitch-deck and video generation, PowerPoint export, and Story Analysis streamed to the browser over server-sent events.',
      'Blueprint Visual Assets, credit progress indicators and design-system updates, plus API integration for the next-generation Blueprint Core.',
      'Project export and import between environments, with ID rewriting and savepoint-based rollback so a failed import leaves nothing behind.',
      'PostHog analytics (cloud and self-hosted) across all apps, with 8 product-usage dashboards.',
    ],
    impact: [
      'One login, one credit wallet and one billing layer shared by three products.',
      'Content and operations teams change AI prompts and models themselves, with no code change or redeploy.',
      'Credits are held before each AI call and settled on actual usage, so AI usage is never under-billed.',
      'Whole projects move safely between UAT and production, rolling back cleanly on failure.',
      'A scheduled job watches every AI provider balance and emails the team until a low account is recharged.',
    ],
    tech: ['Angular', 'TypeScript', 'Java 21', 'Spring Boot', 'Spring Cloud Gateway', 'Spring Security', 'Python', 'FastAPI', 'PostgreSQL', 'Flyway', 'Keycloak', 'OAuth 2.0 / OIDC', 'Razorpay', 'OpenAI', 'Claude', 'Gemini', 'AWS Bedrock', 'Runway', 'PostHog', 'Docker'],
  },
  {
    name: 'AesthatiQ',
    tagline: 'Healthcare Platform',
    category: 'Healthcare · Backend',
    icon: LuHeartPulse,
    color: '#34d399',
    metric: 'Payments · Video consults · Real-time',
    summary:
      'A comprehensive healthcare and clinic management platform that streamlines patient care, pharmacy operations, treatment planning, appointment scheduling and online consultations.',
    highlights: [
      'Pharmacy cart and inventory, with stock allocated by batch expiry',
      'Appointment, treatment and pharmacy bookings paid through PayU; a paid appointment continues to an Agora video consultation',
      'PostgreSQL for structured data, MongoDB for unstructured data, and real-time updates over WebSockets',
    ],
    stats: [
      { value: '3', label: 'Booking types paid through PayU' },
      { value: 'Live', label: 'Video consults after payment' },
      { value: 'FEFO', label: 'Expiry-first stock allocation' },
    ],
    // Simplified system diagram, top to bottom (node options are listed in components/SystemDiagram.js)
    system: {
      layers: [
        ['Patients', 'Doctors', 'Clinics'],
        [
          { label: 'PostgreSQL', sub: 'structured data', side: true },
          { label: 'Spring Boot APIs', sub: 'Java · REST · WebSocket', primary: true, weight: 1.4 },
          { label: 'MongoDB', sub: 'unstructured data', side: true },
        ],
        [
          { label: 'Appointments', sub: 'booking', to: ['PayU'] },
          { label: 'Treatments', sub: 'booking', to: ['PayU'] },
          { label: 'Pharmacy', sub: 'booking', to: ['PayU'] },
        ],
        [{ label: 'PayU', sub: 'payment gateway' }],
        [{ label: 'Agora', sub: 'video consultation', align: 'Appointments', note: 'after payment · appointments only' }],
      ],
      routes: [
        ['Patients', 'Spring Boot APIs', 'Appointments', 'PayU', 'Agora'],
        ['Patients', 'Spring Boot APIs', 'Treatments', 'PayU'],
        ['Patients', 'Spring Boot APIs', 'Pharmacy', 'PayU'],
      ],
      description:
        'Patients, doctors and clinics use the Java Spring Boot REST and WebSocket APIs, which keep structured data in PostgreSQL and unstructured data in MongoDB. Appointment, treatment and pharmacy bookings are paid through PayU. Only a paid appointment continues to an Agora video consultation.',
    },
    details: [
      'Designed and developed pharmacy cart management and inventory workflows.',
      'Implemented intelligent batch allocation based on product expiry and stock availability.',
      'Developed APIs for patient management, clinic operations and treatment plans.',
      'Built the PayU payment integration for appointment, treatment and pharmacy bookings.',
      'Implemented real-time communication using WebSockets.',
      'Integrated Agora Video SDK for secure doctor–patient video consultations, which open once an appointment is paid.',
      'Stored structured data in PostgreSQL and unstructured data in MongoDB.',
      'Developed patient vitals capture and booking workflow enhancements.',
      'Handled complex business validations and cross-module integrations.',
    ],
    impact: [
      'Automated pharmacy operations and virtual consultations, improving healthcare workflow efficiency.',
      'Reduced manual intervention and minimised inventory inconsistencies.',
      'Strengthened payment reliability and delivered seamless patient management.',
      'Enhanced the overall experience for both patients and doctors.',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'PayU', 'Agora SDK', 'WebSockets', 'REST APIs', 'Git'],
  },
  {
    name: 'Snowbeadz Admin',
    tagline: 'Freelance · E-commerce Admin',
    category: 'Freelance · Admin Panel',
    icon: LuUserCog,
    color: '#f472b6',
    metric: '+35% admin workflow speed',
    summary:
      'A feature-rich Angular admin panel for managing products, categories, users and orders on an online dress-shopping platform.',
    highlights: [
      'Full CRUD for dresses, categories, users and orders, built on reusable reactive forms',
      'Responsive admin UI with Angular Material and custom SCSS',
      'Lazy loading, trackBy and OnPush change detection for speed at scale',
    ],
    stats: [
      { value: '4', label: 'Admin modules with full CRUD' },
      { value: 'OnPush', label: 'Change detection for speed' },
      { value: 'Shipped', label: 'Launched to production on time' },
    ],
    system: [
      ['Store admins'],
      [{ label: 'Angular admin panel', sub: 'Reactive Forms · Material', primary: true }],
      ['Dresses', 'Categories', 'Users', 'Orders'],
      [{ label: 'REST APIs', sub: 'RxJS services · Node.js' }],
    ],
    details: [
      'Designed and built an admin interface in Angular, tailored for effective content and user management.',
      'Implemented full CRUD for dresses, categories, users and orders via dynamic, reusable forms.',
      'Used Angular Reactive Forms, Angular Material and custom SCSS for a responsive, intuitive UI.',
      'Integrated REST APIs with Angular services and RxJS for real-time data updates.',
      'Applied lazy loading, trackBy and OnPush change detection for performance at scale.',
      'Worked closely with the client to gather feedback, refine UX and deploy to their needs.',
    ],
    impact: [
      'Enabled non-technical administrators to manage the platform without backend help.',
      'Improved admin workflow speed and data accuracy by over 35%.',
      'Increased stability and performance in high-traffic scenarios.',
      'Delivered on time with high client satisfaction and a successful production launch.',
    ],
    tech: ['Angular', 'RxJS', 'Angular Material', 'REST APIs', 'Node.js'],
  },
  {
    name: 'Dashboard Customization',
    tagline: 'Interactive Analytics Dashboard',
    category: 'Frontend · Data Viz',
    icon: LuLayoutDashboard,
    color: '#60a5fa',
    metric: '+20% user engagement',
    summary:
      'An advanced, highly customisable dashboard with drag-and-drop widgets, theming and rich data visualisation that lifted engagement and performance.',
    highlights: [
      'Drag-and-drop widgets, theme customisation and per-user data filters',
      'Six-plus interactive chart types built with FusionCharts',
      'Performance work that cut load times',
    ],
    stats: [
      { value: '6+', label: 'Chart types' },
      { value: '3', label: 'Ways to personalise' },
      { value: '10', label: 'Months, Agile delivery' },
    ],
    system: [
      ['Users'],
      [{ label: 'Dashboard builder', sub: 'Angular', primary: true }],
      [
        { label: 'Widgets', sub: 'drag & drop' },
        { label: 'Themes', sub: 'customisable' },
        { label: 'Filters', sub: 'per user' },
      ],
      [
        { label: 'FusionCharts', sub: '6+ chart types' },
        { label: 'REST APIs', sub: 'Node.js' },
      ],
    ],
    details: [
      'Led the design and implementation of a new dashboard built on user-centred design principles.',
      'Incorporated advanced, interactive data visualisation that users can customise.',
      'Optimised performance, reducing load times and improving the overall experience.',
      'Delivered drag-and-drop widgets, theme customisation and user-specific data filtering.',
      'Built six-plus distinct chart types with FusionCharts, each tailored to its data.',
    ],
    impact: [
      'Increased user engagement by 20% and overall satisfaction by 15%.',
      'Reduced customer complaints by 25% with intuitive UI and error handling.',
      'Improved system efficiency by 30% for smoother data processing.',
      'Delivered within a 10-month timeline in an Agile environment.',
    ],
    tech: ['Angular', 'FusionCharts', 'REST APIs', 'Node.js'],
  },
  {
    name: 'IoT Dashboard Management',
    tagline: 'Low-code Monitoring Platform',
    category: 'Full-Stack · IoT',
    icon: LuNetwork,
    color: '#22d3ee',
    metric: '+40% customisation flexibility',
    summary:
      'A low-code / no-code IoT dashboard management system enabling efficient, real-time monitoring without heavy engineering effort.',
    highlights: [
      'Drag-and-drop builder for monitoring dashboards, with no code needed',
      'Pre-built templates, modular components and workflow automation',
      'REST APIs in Java, hardened through testing and 50+ resolved issues',
    ],
    stats: [
      { value: 'No-code', label: 'Dashboard builder' },
      { value: '50+', label: 'Issues resolved' },
      { value: 'REST', label: 'APIs built in Java' },
    ],
    system: [
      ['Users'],
      [{ label: 'No-code builder', sub: 'Angular · drag & drop', primary: true }],
      ['Templates', { label: 'Components', sub: 'modular' }, { label: 'Automations', sub: 'workflows' }],
      [
        { label: 'REST APIs', sub: 'Java' },
        { label: 'Device data', sub: 'real-time' },
      ],
    ],
    details: [
      'Built a drag-and-drop interface so users can create monitoring dashboards without code.',
      'Integrated pre-built templates and modular components for quick setup.',
      'Developed and exposed REST APIs for seamless front-end / back-end communication.',
      'Implemented workflow automation to streamline repetitive tasks.',
      'Focused on responsive design for every device and screen size.',
      'Resolved 50+ issues and reached 40% code coverage through comprehensive testing.',
    ],
    impact: [
      'Increased user flexibility and customisation by 40%.',
      'Enhanced performance and stability through optimisation and refactoring.',
      'Enabled more efficient data handling and better-informed decisions.',
      'Streamlined integration with existing systems for end users.',
    ],
    tech: ['Java', 'Angular', 'REST APIs', 'JUnit', 'Agile'],
  },
  {
    name: 'Thrusang Fest',
    tagline: 'National-level Fest Website',
    category: 'Web App · Events',
    icon: LuCalendar,
    color: '#a78bfa',
    metric: '200+ concurrent users · 99% uptime',
    summary:
      'Web application for Thrusang ’22 & ’23 — a large-scale fest with live performances, exhibitions, workshops and interactive events.',
    highlights: [
      'Responsive website with real-time event updates',
      'Django backend for registrations, event data and feedback',
      'Kept running through the fest for 200+ concurrent users',
    ],
    stats: [
      { value: '200+', label: 'Concurrent users' },
      { value: '99%', label: 'Uptime during the fest' },
      { value: '2', label: 'Editions: ’22 and ’23' },
    ],
    system: [
      ['Participants', 'Visitors'],
      [{ label: 'Fest website', sub: 'HTML · CSS · JavaScript', primary: true }],
      [{ label: 'Django backend', sub: 'Python' }],
      ['Registrations', 'Event updates', 'Feedback'],
      ['PostgreSQL'],
    ],
    details: [
      'Created and maintained the website for Thrusang ’22, a national-level technical fest.',
      'Engineered a responsive site with HTML, CSS, JavaScript and Django for real-time event updates.',
      'Integrated Python backend systems for registrations, event data and feedback.',
      'Maintained front end and back end during the fest with 99% uptime.',
      'Optimised for 200+ concurrent users with efficient server-side and database handling.',
      'Crafted an interactive UI that drove a 20% increase in participation.',
    ],
    impact: [
      'Improved the participant and audience experience through better event management.',
      'Attracted a larger audience and higher engagement through online promotion.',
    ],
    tech: ['Django', 'Python', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'E-Commerce Website',
    tagline: 'Angular Storefront',
    category: 'E-commerce · Frontend',
    icon: LuShoppingCart,
    color: '#fb923c',
    metric: '+30% user engagement',
    summary:
      'A full-featured Angular storefront where users browse 1,000+ products, manage a cart and check out securely.',
    highlights: [
      'Product search, filtering and sorting across 1,000+ products',
      'Cart and secure checkout with payment gateway integration',
      'Lazy loading and code splitting for faster page loads',
    ],
    stats: [
      { value: '1,000+', label: 'Products' },
      { value: '15+', label: 'Categories and pages' },
      { value: 'Secure', label: 'Payment checkout' },
    ],
    system: [
      ['Shoppers'],
      [{ label: 'Angular storefront', sub: 'lazy-loaded routes', primary: true }],
      ['Search & filters', 'Cart', 'Checkout'],
      [{ label: 'Product APIs', sub: 'Node.js' }, 'Payment gateway', 'PostgreSQL'],
    ],
    details: [
      'Designed a responsive, interactive UI across 15+ product categories and pages.',
      'Implemented a secure, efficient checkout with payment gateway integration.',
      'Built product search, filtering and sorting for effortless discovery.',
      'Used lazy loading and code splitting for faster page loads.',
      'Collaborated with backend developers on product data and transaction APIs.',
    ],
    impact: [
      'Increased user engagement by 30% with an intuitive interface.',
      'Improved user satisfaction by 25% through better navigation and performance.',
      'Boosted conversion and retention through thoughtful UX.',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'PostgreSQL', 'HTML', 'CSS'],
  },
];

/* -------------------------------- Education ------------------------------- */

export const education = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    school: 'Koneru Lakshmaiah Education Foundation',
    location: 'Vaddeswaram, Guntur',
    period: '2019 — 2023',
    score: '8.64 / 10',
  },
];

/* --------------------------------- Contact -------------------------------- */

export const contactChannels = [
  { label: 'LinkedIn', value: 'in/ampolu-dileep-kumar', href: profile.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', value: 'github.com/Dileep7421', href: profile.github, icon: FaGithub },
  {
    label: 'Location',
    value: 'Srikakulam, Andhra Pradesh, India',
    href: 'https://maps.google.com/?q=Srikakulam,Andhra+Pradesh,India',
    icon: LuMapPin,
  },
];
