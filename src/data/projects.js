// Featured full-stack projects with verified details and architecture flow.
// Only verified live/repo URLs are included; missing links remain null.

export const PROJECTS = [
  {
    id: 'supportflow',
    index: '01',
    name: 'SupportFlow',
    subtitle: 'Full-Stack Support Workflow Platform',
    problem:
      'Teams handling customer requests between Sales and Support need structured routing so requests are assigned fairly without overloading active support engineers.',
    overview:
      'A full-stack support workflow platform built with Spring Boot, React, and MySQL to manage and distribute customer requests across Sales and Support teams with real-time visibility.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'REST APIs', 'WebSocket', 'JWT'],
    features: [
      'Customer request management and structured distribution between Sales and Support teams.',
      'Role-based access control (RBAC) backed by JWT authentication.',
      'Workload-based request assignment with automatic distribution and validation of active workload limits for support engineers.',
      'Real-time updates via WebSocket alongside REST APIs.',
      'Role-specific dashboards giving teams visibility into active workloads.',
    ],
    architectureFlow: [
      {
        step: 'Client Layer',
        detail: 'React role-specific dashboards consume REST APIs and subscribe to real-time WebSocket updates.',
      },
      {
        step: 'Auth & Access Control',
        detail: 'JWT authentication verifies identity and enforces role-based permissions between Sales and Support.',
      },
      {
        step: 'Workflow Engine',
        detail: 'Spring Boot validates active engineer workload limits before automatically assigning incoming requests.',
      },
      {
        step: 'Persistence',
        detail: 'MySQL stores users, roles, request states, and assignment records.',
      },
    ],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'linkify',
    index: '02',
    name: 'Linkify',
    subtitle: 'URL Shortening Service',
    problem:
      'Sharing long URLs is cumbersome without centralized link management, authenticated ownership, reliable redirection, and click performance tracking.',
    overview:
      'A full-stack URL shortening application developed with Spring Boot and MySQL for secure URL creation, management, redirection, and analytics visualization.',
    technologies: [
      'React.js',
      'Spring Boot',
      'MySQL',
      'Spring Security',
      'Spring Data JPA',
      'JWT',
      'Axios',
      'Chart.js',
    ],
    features: [
      'Secure URL creation, management, redirection, and click tracking.',
      'Backend APIs implemented using Spring Security and Spring Data JPA.',
      'JWT-based authentication protecting user-owned links and analytics.',
      'Responsive React dashboard built with Axios for API requests.',
      'Interactive link performance analytics visualized with Chart.js.',
    ],
    architectureFlow: [
      {
        step: 'Analytics Dashboard',
        detail: 'Responsive React UI uses Axios to manage shortened URLs and Chart.js to visualize link metrics.',
      },
      {
        step: 'Security Filter',
        detail: 'Spring Security validates JWT tokens on protected creation and analytics endpoints.',
      },
      {
        step: 'API & Redirection',
        detail: 'Spring Boot controllers handle short-code generation, redirection, and tracking updates via Spring Data JPA.',
      },
      {
        step: 'Database',
        detail: 'MySQL persists user accounts, URL mappings, and click-tracking records.',
      },
    ],
    liveUrl: 'https://benevolent-macaron-aba714.netlify.app/',
    repoUrl: null,
  },
];
