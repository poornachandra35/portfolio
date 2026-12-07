export const projectFilters = [
  { id: 'all', label: 'All work' },
  { id: 'java', label: 'Java & Backend' },
  { id: 'ai', label: 'AI & GenAI' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'other', label: 'Other' },
];

export const projects = [
  {
    id: 'auction-platform',
    name: 'Online Auction Platform',
    featured: true,
    badge: 'Featured',
    summary:
      'A distributed auction platform built as 7+ Spring Boot microservices with 35+ REST APIs, event-driven payment and notification flows, and an LLM-powered assistant.',
    description:
      'Built end to end — requirements, API contracts, service decomposition, testing and containerised deployment.',
    points: [
      'Designed 7+ Spring Boot microservices and 35+ REST APIs, with JUnit tests and API contracts documented for team review.',
      'Implemented Apache Kafka for event-driven payment processing and notification delivery across loosely coupled services.',
      'Integrated an LLM API to build an AI assistant, using prompt engineering to answer user queries contextually.',
      'Set up centralised logging with the ELK Stack to debug and trace errors across distributed services.',
      'Containerised and deployed services with Docker and Kubernetes, with CI/CD through GitHub Actions.',
      'Improved throughput with database indexing, server-side pagination and caching for high-volume bidding.',
    ],
    tech: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'Docker', 'Kubernetes', 'Eureka', 'ELK Stack', 'React'],
    categories: ['java'],
    metrics: [
      { value: '7+', label: 'Spring Boot microservices' },
      { value: '35+', label: 'REST APIs designed and documented' },
      { value: 'Kafka', label: 'Event-driven payments and notifications' },
    ],
    links: {
      github: 'https://github.com/poornachandra35/Auction-Service',
      docs: 'documentation/auction-microservices.html',
    },
  },
  {
    id: 'enterprise-ai',
    name: 'Enterprise AI Knowledge Management Platform',
    featured: true,
    badge: 'AI Platform',
    summary:
      'A cloud-native knowledge platform combining Spring Boot microservices, JWT-based role access and a Retrieval-Augmented Generation pipeline for documents.',
    description:
      'Where my backend work and Spring AI interest meet: secure document handling, semantic search and conversational answering over an internal knowledge base.',
    points: [
      'Architected the platform with Spring Boot microservices, API Gateway, Eureka, JWT authentication and role-based access control.',
      'Implemented a RAG pipeline with Spring AI and LLM APIs for document ingestion, vector embeddings and contextual question answering.',
      'Added conversational memory and AI-generated summaries over enterprise knowledge bases.',
      'Built event-driven document processing and notification workflows with Kafka, containerised via Docker with CI/CD on GitHub Actions.',
      'Improved response times with Redis caching and vector search.',
    ],
    tech: ['Java 21', 'Spring Boot', 'Spring Cloud', 'Spring AI', 'RAG', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'React'],
    categories: ['java', 'ai', 'fullstack'],
    metrics: [
      { value: 'RAG', label: 'Spring AI retrieval pipeline' },
      { value: 'JWT', label: 'Role-based access control' },
      { value: 'Redis', label: 'Caching over vector search' },
    ],
    links: {
      github:
        'https://github.com/poornachandra35/Java/tree/main/Enterprise%20AI%20Knowledge%20Management%20Platform',
    },
  },
  {
    id: 'url-analytics',
    name: 'Smart URL Shortening & Click Analytics Platform',
    summary:
      'A Spring Boot service for creating short links and tracking click analytics on top of a MySQL store.',
    tech: ['Java', 'Spring Boot', 'REST API', 'MySQL'],
    categories: ['java'],
    links: { github: 'https://github.com/poornachandra35/Java/tree/main/URL-Shortener' },
  },
  {
    id: 'ai-attendance',
    name: 'AI Attendance & Leave System',
    summary:
      'A deployed attendance and leave management application with a React interface, Flask API and MySQL storage.',
    tech: ['Flask', 'React', 'MySQL', 'AWS'],
    categories: ['fullstack', 'ai'],
    links: {
      live: 'https://nstars.pythonanywhere.com/',
      github: 'https://github.com/poornachandra35/absent_tracker',
    },
  },
  {
    id: 'algorithmic-toolkit',
    name: 'Advanced Algorithmic Optimisation Toolkit',
    summary:
      'Graph colouring and Sudoku solvers exposed as FastAPI endpoints and explored through an interactive React front end.',
    points: [
      'Graph colouring via backtracking for resource allocation and conflict resolution.',
      'Sudoku solver with optimised pruning, using NumPy and Pydantic for validation.',
    ],
    tech: ['Python', 'FastAPI', 'React.js', 'NumPy', 'Pydantic'],
    categories: ['other', 'ai'],
    links: {
      github: 'https://github.com/poornachandra35/Advanced-Algorithmic-Optimization-Toolkit',
    },
  },
  {
    id: 'cloud-api-services',
    name: 'Cloud Native API Services',
    summary:
      'A multi-service API experiment pairing FastAPI and Go with a machine learning inference service.',
    tech: ['FastAPI', 'Go', 'Machine Learning'],
    categories: ['other'],
    links: {
      github: 'https://github.com/poornachandra35/Multi-Service-API-with-FastAPI-Go-Machine-Learning',
    },
  },
  {
    id: 'smartcart-ai',
    name: 'SmartCart AI',
    summary:
      'A personalised e-commerce recommendation engine built with Python and machine learning.',
    tech: ['Python', 'Machine Learning', 'Recommendation Systems'],
    categories: ['ai', 'other'],
    links: { github: 'https://github.com/poornachandra35/RecommendaFy-Project-main' },
  },
  {
    id: 'sorting-visualizer',
    name: 'Sorting Algorithms Visualizer',
    summary:
      'An interactive visualiser that steps through classic sorting algorithms to make their behaviour visible.',
    tech: ['JavaScript', 'Data Structures & Algorithms'],
    categories: ['other'],
    links: { github: 'https://github.com/poornachandra35/sorting-algorithms-visualizer' },
  },
  {
    id: 'banking-system',
    name: 'Banking System',
    summary:
      'A console banking application covering accounts, transactions and persistence with JDBC and MySQL.',
    tech: ['Java', 'JDBC', 'MySQL'],
    categories: ['java'],
    links: { github: 'https://github.com/poornachandra35/Java/tree/main/BANKING%20SYSTEM' },
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio Website',
    summary:
      'This site — a modular, data-driven portfolio built with semantic HTML, hand-written CSS and a small Vite build.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
    categories: ['other'],
    links: {
      live: 'https://poornachandra35.github.io/portfolio/',
      github: 'https://github.com/poornachandra35/portfolio',
    },
  },
];
