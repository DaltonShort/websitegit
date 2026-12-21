const gh = (repo) => `https://github.com/DaltonShort/${repo}`;

export const categories = ['Personal', 'Professional Training', 'Academic'];

export const projects = [
  {
    id: 'clover',
    title: 'Clover',
    year: 2026,
    category: 'Personal',
    featured: true,
    summary:
      'Cozy botanical Android app for couples with a shared calendar, check-off lists, Date Match swipe deck, milestone countdowns, and direct Home Wi-Fi peer-to-peer sync.',
    details: [
      'Zero-account, zero-cloud phone-to-phone sync over local Wi-Fi with automatic mDNS discovery.',
      'Shared calendar with Google Calendar .ics import/export, per-event reminders, and a native home-screen widget.',
      'Date Match pulls nearby places via OpenStreetMap or Google Places and saves mutual matches to collections.',
      'Signed release APKs and in-app self-updates published automatically via GitHub Actions and GitHub Releases.',
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'Android', 'mDNS / P2P', 'GitHub Actions'],
    github: gh('clover'),
  },
  {
    id: 'customacro',
    title: 'CustoMacro',
    year: 2026,
    category: 'Personal',
    featured: true,
    summary:
      'Customizable Windows macro utility for gaming and productivity with hotkey-triggered macros, input recording, per-app profiles, and a global panic key.',
    details: [
      'Platform-independent .NET 9 core (models, JSON persistence, trigger/record/playback engines) tested with xUnit.',
      'Low-level Win32 keyboard/mouse hooks, SendInput injection, and active-window tracking for per-app profiles.',
      'WPF desktop UI built iteratively with TDD and phased architecture docs.',
    ],
    tags: ['C#', '.NET 9', 'WPF', 'Win32 API', 'xUnit'],
    github: gh('customacro'),
  },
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
];
