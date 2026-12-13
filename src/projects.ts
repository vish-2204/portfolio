export type ProjectFilter = 'ai' | 'web';

export type Project = {
  id: string;
  filter: ProjectFilter;
  index: string;
  kicker: string;
  title: string;
  tagline: string;
  summary: string;
  tags: string[];
  overview: string;
  approach: string;
  flow: string[];
  note?: string;
  live?: string;
  source?: string;
};

// Project details come from Vishakha Bisen's résumé (December 2026) and her public GitHub (github.com/vish-2204).
export const projects: Project[] = [
  {
    id: 'pip',
    filter: 'ai',
    index: '01',
    kicker: 'Agentic AI · Full stack',
    title: 'Pip — AI Purchasing Agent',
    tagline: 'Decide. Act. Then check.',
    summary: 'An AI agent that makes, executes and validates purchasing decisions for a quick-commerce retailer—and self-corrects when suppliers under-deliver.',
    tags: ['Next.js', 'TypeScript', 'SQLite', 'LLM tool calling', 'Zod'],
    overview: 'The LLM investigates through tools and proposes an order, while a deterministic policy engine and constraint engine decide. A proposal that breaks a hard constraint is overridden and never executed; one that drifts too far from the data is routed to a human for approval.',
    approach: 'Before acting, the agent writes an explicit expectation. After acting, it re-reads the database rather than trusting the write tool’s reply—so when a supplier accepts 1,500 units but confirms only 400, the agent notices and re-orders elsewhere, within a bounded number of attempts. An evaluation suite of 9 cases and 78 checks, including negative controls, keeps it honest.',
    flow: ['Investigate', 'Propose', 'Constrain', 'Execute', 'Verify & self-correct'],
    note: 'The live demo runs on a free tier with simulated suppliers, so the first visit can take up to a minute to wake up.',
    live: 'https://ai-purchasing-agent-i251.onrender.com',
    source: 'https://github.com/vish-2204/ai-purchasing-agent',
  },
  {
    id: 'rl',
    filter: 'ai',
    index: '02',
    kicker: 'Reinforcement learning · Ethara AI',
    title: 'RL Environments for Code Generation',
    tagline: 'Stubbed code. Rebuilt by agents.',
    summary: 'An RL environment where AI agents rebuild Python libraries from stubbed source code and are scored by the library’s own unit tests.',
    tags: ['Python', 'Docker', 'Commit0', 'pytest', 'AST', 'Aider'],
    overview: 'I prepared Python libraries for a reinforcement learning environment where AI agents rebuild them from stubbed source code and are scored by the libraries’ own unit tests.',
    approach: 'For each library I validated the repository, built its Docker image, and verified the test IDs used for scoring. I then generated agent trajectories with Claude, Kimi, GLM, and MiniMax models.',
    flow: ['Validate repo', 'Stub source', 'Build image', 'Verify test IDs', 'Generate trajectories'],
    note: 'Professional work at Ethara AI. The environment is internal; this describes my contributions.',
  },
  {
    id: 'fakenews',
    filter: 'ai',
    index: '03',
    kicker: 'Machine learning · MCA major project',
    title: 'Fake News Detector',
    tagline: 'From headlines to the truth.',
    summary: 'A machine learning model that classifies news articles as real or fake to help readers spot misinformation.',
    tags: ['Python', 'NLP', 'scikit-learn', 'Machine learning'],
    overview: 'A machine learning model that classifies news articles as real or fake. I built it as my major project for the MCA programme at AITR, Indore.',
    approach: 'Articles go through text preprocessing and feature extraction before a classifier trained with scikit-learn predicts whether each one is real or fake.',
    flow: ['Collect articles', 'Preprocess text', 'Extract features', 'Train model', 'Classify'],
    note: 'Academic major project at AITR. A public implementation is not linked here.',
  },
  {
    id: 'taskly',
    filter: 'web',
    index: '04',
    kicker: 'Full stack · MERN',
    title: 'Taskly — Team Task Manager',
    tagline: 'Team work, made visible.',
    summary: 'A full-stack team task manager with 8 pages, a REST API across 5 resource groups, JWT auth and role-based access.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT'],
    overview: 'A MERN team task manager with 8 pages and a REST API covering 5 resource groups. Teams plan work on a drag-and-drop Kanban board, track overdue tasks, and search and filter what matters.',
    approach: 'JWT authentication and role-based access control separate admin and member permissions. An analytics dashboard shows a 14-day completion trend so the team can see how work is moving.',
    flow: ['Sign in', 'Plan on the board', 'Drag to done', 'Track overdue', 'Review the trend'],
    source: 'https://github.com/vish-2204/team-task-manager',
  },
];
