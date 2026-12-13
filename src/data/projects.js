const gh = (repo) => `https://github.com/DaltonShort/${repo}`;

export const categories = ['Personal', 'Professional Training', 'Academic'];

export const projects = [
  {
    id: 'puzzlesolver',
    title: 'PuzzleSolver',
    year: 2026,
    category: 'Personal',
    featured: true,
    summary:
      'Autonomous framework that watches an Android emulator, reads the puzzle board with computer vision, solves it algorithmically and plays it with taps and swipes.',
    details: [
      'State-machine runtime: capture → recognize → parse board → solve → act → log.',
      'Modular game adapters on top of shared solver categories; first target is Amaze GO!.',
      'Built for agent-assisted development with architecture docs, roadmap and handoff notes.',
    ],
    tags: ['Python', 'OpenCV', 'NumPy', 'Android Emulator'],
    github: gh('PuzzleSolver'),
  },
  {
    id: 'buildforge',
    title: 'BuildForge',
    year: 2026,
    category: 'Personal',
    featured: true,
    summary:
      'Windows desktop app that analyzes user-created builds — Path of Exile 2, Diablo, Warframe, PC builds and more — and recommends improvements through a generic rules engine.',
    details: [
      'Clean Architecture with MVVM: Domain, Application, Infrastructure and WPF App layers.',
      'SQLite via Entity Framework Core, Serilog logging and Microsoft DI.',
      'Strict test-driven development with xUnit and CI on GitHub Actions.',
    ],
    tags: ['C#', '.NET 9', 'WPF', 'EF Core', 'SQLite', 'xUnit'],
    private: true,
  },
  {
    id: 'customacro',
    title: 'CustomMacro',
    year: 2026,
    category: 'Personal',
    featured: true,
    summary:
      'Desktop macro profile manager: create, save and toggle profiles of trigger-key macros, with a global key listener and a modern Qt interface.',
    details: [
      'Profiles and macros persisted as JSON; individual macros can be toggled on and off.',
      'Sidebar, profile controls and macro editor built with PySide6.',
      'Windows-first, designed with Linux compatibility in mind.',
    ],
    tags: ['Python', 'PySide6', 'pynput'],
    github: gh('customacro'),
  },
  {
    id: 'website',
    title: 'This Website',
    year: 2026,
    category: 'Personal',
    summary:
      'React single-page portfolio with Google sign-in, a Firestore-backed admin panel for managing projects and an EmailJS contact form.',
    details: [
      'Route-level code splitting; Firebase loads only when a page needs it.',
      'Lint, build and deploy to GitHub Pages on every merge via GitHub Actions.',
    ],
    tags: ['React', 'Vite', 'Firebase', 'GitHub Actions'],
    github: gh('websitegit'),
    link: 'https://daltonshort.github.io/websitegit/',
  },
  {
    id: 'cog-citi',
    title: 'Bank Design Project',
    year: 2026,
    category: 'Professional Training',
    summary:
      'Employee-management banking app with a Flask REST API, SQLAlchemy models, a repository data-access layer and a React (Vite) front end.',
    details: [
      'Layered architecture: models, controllers, services and repository.',
      'SQL schema script plus ORM models for the database layer.',
    ],
    tags: ['Python', 'Flask', 'SQLAlchemy', 'React', 'SQL'],
    github: gh('Cog-Citi'),
  },
  {
    id: 'cognixia',
    title: 'ServiceNow Front-End Training',
    year: 2025,
    category: 'Professional Training',
    summary:
      "Class demos from Cognixia's CDW ServiceNow front-end program, progressing from HTML and CSS through JavaScript to API integration.",
    tags: ['HTML', 'CSS', 'JavaScript', 'REST APIs'],
    github: gh('Cognixia_Training_Workspace'),
  },
  {
    id: 'eportfolio',
    title: 'CS 499 Capstone ePortfolio',
    year: 2024,
    category: 'Academic',
    summary:
      'Capstone portfolio: a recorded three-part code review plus enhancements in software design, algorithms and data structures, and databases.',
    details: [
      'Ported a Java command-line rescue-animal tracker to C++ (algorithms & data structures).',
      'Database enhancement to an inventory application using SQLite with parameterized queries.',
      'Professional self-assessment covering collaboration, communication and security.',
    ],
    tags: ['C++', 'Java', 'SQLite', 'Code Review'],
    github: gh('ePortfolio'),
    link: 'https://youtu.be/5_t4mzOm8ys',
    linkLabel: 'Code review',
  },
  {
    id: 'travlr',
    title: 'Travlr Getaways',
    year: 2025,
    category: 'Academic',
    summary:
      'Full-stack travel booking site: Express with Handlebars views, a REST API backed by MongoDB and Mongoose, and a single-page admin front end.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Handlebars', 'SPA'],
    github: gh('CS-465'),
  },
  {
    id: 'inventory-android',
    title: 'Inventory Tracker (Android)',
    year: 2024,
    category: 'Academic',
    summary:
      'Android app for small businesses to track inventory in a grid, with login and account creation, a local SQLite database and SMS alerts when stock runs low.',
    tags: ['Java', 'Android', 'SQLite', 'SMS'],
    github: gh('CS-360'),
  },
  {
    id: 'treasure-hunt',
    title: 'Treasure Hunt AI',
    year: 2024,
    category: 'Academic',
    summary:
      'Deep Q-learning agent that learns to navigate a maze to the treasure. I implemented the Q-training loop with experience replay.',
    tags: ['Python', 'Keras', 'Reinforcement Learning', 'Jupyter'],
    github: gh('CS-370'),
  },
  {
    id: 'grazioso',
    title: 'Grazioso Salvare Dashboard',
    year: 2024,
    category: 'Academic',
    summary:
      'Interactive dashboard for an animal-rescue organization, powered by a reusable Python CRUD module for MongoDB.',
    tags: ['Python', 'MongoDB', 'Dash', 'Jupyter'],
    github: gh('CS-340-Client-server-Development'),
  },
  {
    id: 'opengl-scene',
    title: '3D Scene in OpenGL',
    year: 2024,
    category: 'Academic',
    summary:
      'Textured 3D scene built from primitive meshes with shared VAO/VBO data, a WASD + mouse camera, adjustable speed and an orthographic/perspective toggle.',
    tags: ['C++', 'OpenGL', 'GLSL', '3D Graphics'],
    github: gh('CS-330-Comp-Graphic-and-visualizations'),
  },
  {
    id: 'ai-analysis',
    title: 'AI Search Analysis',
    year: 2025,
    category: 'Academic',
    summary:
      'Written analyses of AI agents: move analysis, logic and function outcomes, code analysis and methods beyond heuristics.',
    tags: ['AI', 'Search', 'Heuristics'],
    github: gh('IT450-Artificial-Intelligence'),
  },
  {
    id: 'artemis',
    title: 'Artemis Financial Security Review',
    year: 2023,
    category: 'Academic',
    summary:
      'Vulnerability assessment and secure refactoring for a financial consulting client, focused on secure communications and protecting sensitive stored data.',
    tags: ['Java', 'Secure Coding', 'Vulnerability Assessment'],
    private: true,
  },
  {
    id: 'contact-service',
    title: 'Contact Service & JUnit Tests',
    year: 2023,
    category: 'Academic',
    summary: 'Java object and service classes with thorough JUnit test suites covering validation and edge cases.',
    tags: ['Java', 'JUnit', 'Unit Testing'],
    private: true,
  },
  {
    id: 'course-planner',
    title: 'Course Planner',
    year: 2023,
    category: 'Academic',
    summary:
      'Command-line advising tool that loads a course file, sorts courses and prints prerequisites, after comparing the run-time trade-offs of three data structures.',
    tags: ['C++', 'Data Structures', 'Algorithms'],
    private: true,
  },
  {
    id: 'driverpass',
    title: 'DriverPass System Design',
    year: 2023,
    category: 'Academic',
    summary: "Business requirements and UML system design for a platform that prepares students for the DMV driver's test.",
    tags: ['UML', 'Requirements', 'System Design'],
    private: true,
  },
  {
    id: 'gaming-room',
    title: 'Draw It or Lose It — Design',
    year: 2023,
    category: 'Academic',
    summary:
      "Software design document for taking The Gaming Room's Android-only game cross-platform as a web-based Java application.",
    tags: ['Java', 'Software Design', 'Cross-Platform'],
    private: true,
  },
  {
    id: 'agile',
    title: 'Agile / Scrum Project',
    year: 2023,
    category: 'Academic',
    summary: 'Scrum final project on user stories, iterative development and agile team roles.',
    tags: ['Scrum', 'User Stories', 'SDLC'],
    private: true,
  },
  {
    id: 'sales-tracker',
    title: 'Grocery Sales Tracker',
    year: 2023,
    category: 'Academic',
    summary:
      'Menu-driven C++ program that analyzes a store sales file — item lookups, frequency counts and a text histogram — and backs up the data before processing.',
    tags: ['C++', 'File I/O'],
    private: true,
  },
];
