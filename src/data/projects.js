// Featured full-stack projects with verified details and illustrative architecture diagrams.
// Only verified live/repo URLs are included; missing links remain null.

export const PROJECTS = [
  {
    id: 'supportflow',
    index: '01',
    name: 'SupportFlow',
    subtitle: 'Full-Stack Support Workflow Platform',
    diagramLabel: 'Illustrative Architecture',
    summary:
      'Routes customer requests between Sales and Support teams with role-based JWT access, workload limits, and live WebSocket updates.',
    problem:
      'Teams handling customer requests between Sales and Support need structured routing so requests are assigned fairly without overloading active support engineers.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'REST APIs', 'WebSocket', 'JWT'],
    diagramSteps: [
      {
        title: 'React Frontend',
        sub: 'Role Dashboards & WebSocket',
        detail: 'Role-specific Sales & Support dashboards consume REST APIs and receive real-time WebSocket updates.',
      },
      {
        title: 'Spring Boot APIs',
        sub: 'JWT Auth + Workload Rules',
        detail: 'Spring Boot enforces JWT role-based access control and validates active workload limits before auto-assigning requests.',
      },
      {
        title: 'MySQL Database',
        sub: 'Requests & Workloads',
        detail: 'Persists user roles, request states, assignment history, and active engineer workload counts.',
      },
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
    subtitle: 'URL Shortening & Analytics Platform',
    diagramLabel: 'Illustrative Workflow',
    summary:
      'Full-stack URL shortener with Spring Security JWT auth, fast redirection, and a Chart.js dashboard for link analytics.',
    problem:
      'Sharing long URLs is cumbersome without centralized link management, authenticated ownership, reliable redirection, and click performance tracking.',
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
    diagramSteps: [
      {
        title: 'React + Axios',
        sub: 'Dashboard & Chart.js',
        detail: 'Responsive React UI uses Axios to create/manage links and Chart.js to visualize link performance analytics.',
      },
      {
        title: 'Spring Security',
        sub: 'JWT + Short-Code API',
        detail: 'JWT authentication protects link management endpoints while controllers handle short-code creation and HTTP redirection.',
      },
      {
        title: 'MySQL + JPA',
        sub: 'Links & Click Tracking',
        detail: 'Spring Data JPA persists user accounts, shortened URL mappings, and click-tracking analytics in MySQL.',
      },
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
