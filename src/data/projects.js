// Featured full-stack projects with verified details and illustrative diagrams.
// Only verified live/repo URLs are included; missing links remain null.

export const PROJECTS = [
  {
    id: 'supportflow',
    index: '01',
    name: 'SupportFlow',
    subtitle: 'Full-Stack Support Workflow Platform',
    diagramTitle: 'Illustrative Architecture & Workload Routing',
    summary:
      'Manages and distributes customer requests between Sales and Support teams with JWT role-based access, active workload limits, and WebSocket updates.',
    problem:
      'Teams handling customer requests between Sales and Support need structured routing so tickets are assigned fairly without exceeding active engineer workload limits.',
    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'MySQL',
      'REST APIs',
      'WebSocket',
      'JWT',
    ],
    architectureNodes: [
      {
        title: 'React Frontend',
        detail: 'Role-specific Sales & Support dashboards consuming REST APIs and WebSocket updates.',
      },
      {
        title: 'Spring Boot Backend',
        detail: 'Validates JWT roles and active engineer workload limits before assigning incoming tickets.',
      },
      {
        title: 'MySQL Database',
        detail: 'Persists user roles, customer request states, and assignment records.',
      },
    ],
    workloadFlow: ['Sales / Support Request', 'Workload Limit Check', 'Balanced Assignment'],
    highlights: [
      'Customer request management across Sales and Support teams',
      'JWT authentication & role-based access control',
      'Workload-based assignment with active limit validation',
      'Real-time updates via WebSocket & REST APIs',
    ],
    features: [
      'Customer request management and structured distribution between Sales and Support teams.',
      'Role-based access control (RBAC) backed by JWT authentication.',
      'Workload-based request assignment with automatic distribution and validation of active workload limits for support engineers.',
      'Real-time updates via WebSocket alongside REST APIs.',
      'Role-specific dashboards giving teams visibility into active workloads.',
    ],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'linkify',
    index: '02',
    name: 'Linkify',
    subtitle: 'URL Shortening Service',
    diagramTitle: 'Illustrative Shortening & Redirection Workflow',
    summary:
      'Full-stack URL shortening application with Spring Security JWT authentication, fast short-link redirection, and Chart.js click analytics.',
    problem:
      'Sharing long URLs is cumbersome without centralized link management, authenticated ownership, reliable redirection, and click performance tracking.',
    technologies: [
      'Java',
      'Spring Boot',
      'MySQL',
      'Spring Security',
      'JWT',
      'React.js',
      'Chart.js',
    ],
    architectureNodes: [
      {
        title: 'Long URL',
        detail: 'Authenticated React dashboard submits target URLs via Axios with JWT credentials.',
      },
      {
        title: 'Backend Processing',
        detail: 'Spring Security & Spring Data JPA validate access, generate short codes, and persist mappings.',
      },
      {
        title: 'Short URL',
        detail: 'Compact shortened link stored per user in MySQL and surfaced in the analytics dashboard.',
      },
      {
        title: 'Redirection',
        detail: 'Resolves incoming short links to destination URLs while recording click analytics for Chart.js.',
      },
    ],
    workloadFlow: null,
    highlights: [
      'Secure URL creation, management & short-link redirection',
      'Spring Security & JWT-authenticated user access',
      'Click tracking & analytics visualization with Chart.js',
      'Responsive React dashboard powered by Spring Data JPA & MySQL',
    ],
    features: [
      'Secure URL creation, management, redirection, and click tracking.',
      'Backend APIs implemented using Spring Security and Spring Data JPA.',
      'JWT-based authentication protecting user-owned links and analytics.',
      'Responsive React dashboard built with Axios for API requests.',
      'Interactive link performance analytics visualized with Chart.js.',
    ],
    liveUrl: 'https://benevolent-macaron-aba714.netlify.app/',
    repoUrl: null,
  },
];
