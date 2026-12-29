export type ProjectCategory = 'ai-robotics' | 'fullstack' | 'embedded';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  x: number; // 0..760 SVG coordinate
  y: number; // 0..265 SVG coordinate
  tone: 'accent' | 'cyan' | 'emerald' | 'neutral';
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  category: ProjectCategory;
  featured?: boolean;
  impactMetric: string;
  impactLabel: string;
  image?: string;
  repoUrl?: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  architecture: {
    title: string;
    description: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  badge: string;
  highlights: string[];
  skills: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  domain: 'Robotics & Space' | 'AI & Big Data' | 'Full-Stack & Impact' | 'Embedded' | 'Business';
}

export interface ExtracurricularItem {
  id: string;
  title: string;
  role: string;
  period: string;
  metric: string;
  details: string[];
  interactiveType?: 'chess';
}

export const PROFILE = {
  name: 'Michael Nagi Kamal',
  initials: 'MK',
  headline: 'Engineering AI Systems & Scalable Data Analytics from Silicon to Cloud.',
  roles: [
    'AI & Machine Learning Engineer',
    'Data Analyst & Big Data Engineer',
    'Autonomous Robotics & Full-Stack Engineer',
  ],
  bio: 'Senior Computer Engineering student at Ain Shams University pursuing a dual degree with the University of East London (UEL). My core spotlight is Artificial Intelligence, Machine Learning, and Data Analytics - backed by Huawei & NTI HCIA-AI and HCIA-Big Data residencies, distributed LLM & computer vision systems, qualifying 6th globally for ERC 2026 in Poland on Jetson AGX Xavier, and building an educational platform reaching 1.7 million students.',
  location: 'Heliopolis – Cairo, Egypt',
  coordinates: '30°06\'28.2"N 31°20\'19.8"E',
  birthDate: '26 Feb 2004',
  email: 'michael.nagui.kiriakos@gmail.com',
  phone: '+20 122 544 8037',
  github: 'https://github.com/Michael124578',
  githubHandle: 'Michael124578',
  linkedin: 'https://linkedin.com/in/michael-kiriakos',
  linkedinHandle: 'michael-kiriakos',
  availability: 'Open to Internships, Grad Roles & High-Impact Engineering Projects',
};

export const HERO_METRICS = [
  {
    value: '#06',
    label: 'Globally Ranked',
    detail: 'ERC 2026 Poland On-Site Finals - ASU ROAR Rover',
    accent: 'accent' as const,
  },
  {
    value: '1.7M+',
    label: 'Students Reached',
    detail: 'WAII Plus E-Learning Platform (Rashid Petroleum & Burullus)',
    accent: 'cyan' as const,
  },
  {
    value: '3.18',
    label: 'Dual-Degree GPA',
    detail: 'Ain Shams University x University of East London [UEL] (May 2027)',
    accent: 'emerald' as const,
  },
  {
    value: '2x HCIA',
    label: 'AI & Big Data',
    detail: 'Huawei & NTI Residencies · Spark, Hadoop, PyTorch & TensorFlow',
    accent: 'neutral' as const,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'asu-roar-rover',
    code: 'SYS-01 // AEROSPACE & AUTONOMY',
    title: 'ASU Racing Team – ROAR (ERC 2026)',
    shortTitle: 'ROAR Autonomous Rover',
    role: 'Supervisor Team Member - ERC 2026 International Competition',
    organization: 'Ain Shams University & European Space Foundation',
    period: 'Sep 2025 – Sep 2026',
    location: 'Cairo, Egypt → Poland Finals',
    category: 'ai-robotics',
    featured: true,
    impactMetric: '6th Globally',
    impactLabel: 'Qualified for International On-Site Finals in Poland',
    image: '/images/rover-hero.jpg',
    summary:
      'Coordinated cross-functional low-level hardware and high-level autonomous software subteams to engineer a Mars-analog rover, supervising full-stack Linux/Docker integration and end-to-end validation on Jetson AGX Xavier.',
    highlights: [
      'Coordinated cross-functional low-level and high-level autonomous teams ensuring seamless subsystem integration across perception, navigation, and actuation.',
      'Managed Dockerized Linux development environments and supervised end-to-end system testing directly on NVIDIA Jetson AGX Xavier.',
      'Secured qualification for the prestigious international on-site ERC 2026 Competition finals in Poland, ranking 6th globally.',
    ],
    techStack: ['ROS2', 'ROS Melodic', 'Docker', 'Linux/WSL', 'Jetson AGX Xavier', 'Python', 'C++', 'OpenCV'],
    architecture: {
      title: 'Autonomous Rover Subsystem Pipeline',
      description:
        'Dockerized ROS2 autonomy stack bridging high-level navigation on Jetson AGX Xavier with real-time low-level motor/sensor control.',
      nodes: [
        {
          id: 'sensors',
          label: 'Perception Array',
          sublabel: 'LiDAR · Stereo Vision',
          detail: 'Streams depth point clouds and RGB stereo feeds for terrain mapping and obstacle detection.',
          x: 92,
          y: 145,
          tone: 'cyan',
        },
        {
          id: 'docker',
          label: 'Dockerized Linux',
          sublabel: 'Reproducible Env',
          detail: 'Containerized Ubuntu/ROS environments ensuring zero drift between dev laptops and rover onboard compute.',
          x: 340,
          y: 48,
          tone: 'neutral',
        },
        {
          id: 'jetson',
          label: 'Jetson AGX Xavier',
          sublabel: 'ROS2 Autonomy Core',
          detail: 'Primary onboard edge compute orchestrating sensor fusion, ROS2 nodes, and end-to-end integration tests.',
          x: 340,
          y: 182,
          tone: 'accent',
        },
        {
          id: 'planner',
          label: 'Nav & Mission AI',
          sublabel: 'SLAM · Pathing',
          detail: 'Autonomous localization, waypoint planning, and hazard avoidance qualified #6 globally for ERC 2026.',
          x: 635,
          y: 68,
          tone: 'cyan',
        },
        {
          id: 'actuators',
          label: 'Low-Level ECUs',
          sublabel: 'Drive · Arm Control',
          detail: 'Real-time embedded controllers executing velocity commands, suspension kinematics, and robotic arm telemetry.',
          x: 635,
          y: 198,
          tone: 'emerald',
        },
      ],
      edges: [
        { from: 'sensors', to: 'jetson', label: 'Raw Streams' },
        { from: 'docker', to: 'jetson', label: 'Container Runtime' },
        { from: 'jetson', to: 'planner', bidirectional: true, label: 'ROS2 Topics' },
        { from: 'planner', to: 'actuators', label: 'Cmd Vel' },
        { from: 'jetson', to: 'actuators', label: 'Telemetry' },
      ],
    },
  },
  {
    id: 'waii-plus',
    code: 'SYS-02 // LARGE-SCALE EDTECH',
    title: 'WAII Plus E-Learning Program (Beheira)',
    shortTitle: 'WAII Plus Platform',
    role: 'Frontend & Platform Engineer (Industry-Sponsored)',
    organization: 'Rashid Petroleum Company & Burullus Gas Company',
    period: 'Sep 2025 – Aug 2026',
    location: 'Cairo & Beheira, Egypt',
    category: 'fullstack',
    featured: true,
    impactMetric: '1.7M+ Students',
    impactLabel: 'Officially Recognized by ASU Engineering & Rashpetco',
    image: '/images/waii-plus.jpg',
    repoUrl: 'https://github.com/Michael124578/e-learningSoftwareSystem',
    summary:
      'Industry-sponsored large-scale educational web platform engineered to deliver interactive safety awareness and risk prevention training to 1.7 million school students across Beheira.',
    highlights: [
      'Contributed to the design and development of WAII Plus, a large-scale educational platform serving 1.7 million school students focused on safety awareness and risk prevention.',
      'Developed responsive and interactive front-end components using React, enhancing student engagement and accessibility across desktop and mobile devices.',
      'Received official recognition from the Faculty of Engineering, Ain Shams University, and Rashid Petroleum Company for project contributions.',
    ],
    techStack: ['React', 'JS', 'HTML', 'CSS', 'Node.js', 'MongoDB', 'Express', 'Git'],
    architecture: {
      title: 'High-Reach Accessible E-Learning Architecture',
      description:
        'Responsive React component library engineered for seamless multi-device accessibility across Beheira school networks.',
      nodes: [
        {
          id: 'students',
          label: '1.7M+ Students',
          sublabel: 'Mobile & Desktop',
          detail: 'School students across Beheira accessing safety awareness content from varied low-bandwidth devices.',
          x: 92,
          y: 132,
          tone: 'cyan',
        },
        {
          id: 'react',
          label: 'React UI Core',
          sublabel: 'Accessible Modules',
          detail: 'Responsive, interactive React frontend engineered for high engagement and cross-device accessibility.',
          x: 315,
          y: 132,
          tone: 'accent',
        },
        {
          id: 'curriculum',
          label: 'Safety Engine',
          sublabel: 'Risk Prevention',
          detail: 'Interactive risk prevention modules and scenario-based educational lessons for young learners.',
          x: 535,
          y: 66,
          tone: 'emerald',
        },
        {
          id: 'analytics',
          label: 'Progress Layer',
          sublabel: 'Assessment & Reach',
          detail: 'Tracks learner completion, engagement metrics, and school-level deployment readiness.',
          x: 535,
          y: 198,
          tone: 'neutral',
        },
        {
          id: 'impact',
          label: 'Beheira Rollout',
          sublabel: 'Rashpetco x ASU',
          detail: 'Officially recognized by Ain Shams Engineering and Rashid Petroleum Company for community impact.',
          x: 682,
          y: 132,
          tone: 'accent',
        },
      ],
      edges: [
        { from: 'students', to: 'react', label: 'Responsive UI' },
        { from: 'react', to: 'curriculum', label: 'Lessons' },
        { from: 'react', to: 'analytics', label: 'Engagement' },
        { from: 'curriculum', to: 'impact' },
        { from: 'analytics', to: 'impact' },
      ],
    },
  },
  {
    id: 'distributed-ai-inference',
    code: 'SYS-03 // DISTRIBUTED AI INFRA',
    title: 'Distributed AI Inference System',
    shortTitle: 'Distributed LLM Cluster',
    role: 'Systems Architect & Backend Engineer',
    organization: 'Team Project - Ain Shams University',
    period: 'Feb 2026 – Jun 2026',
    location: 'Cairo, Egypt',
    category: 'ai-robotics',
    featured: true,
    impactMetric: 'Master-Worker',
    impactLabel: 'Multi-Container Dockerized Local LLM Orchestration',
    image: '/images/distributed-ai.jpg',
    summary:
      'Architected a fault-aware distributed inference backend using a Master-Worker topology to dispatch and load-balance AI model inference workloads across containerized local LLM nodes.',
    highlights: [
      'Architected a distributed backend using Master-Worker topology to delegate AI model inference tasks seamlessly across heterogeneous compute nodes.',
      'Orchestrated a scalable multi-container runtime via Docker, streamlining local LLM deployment and execution with Ollama and Python.',
    ],
    techStack: ['Python', 'Docker', 'Ollama', 'Distributed Systems', 'Linux/WSL', 'Git'],
    architecture: {
      title: 'Master-Worker Containerized LLM Topology',
      description:
        'Central dispatcher schedules inference queues over isolated Docker containers running local Ollama runtimes.',
      nodes: [
        {
          id: 'client',
          label: 'Inference Client',
          sublabel: 'Prompt Payload',
          detail: 'Submits concurrent model inference requests and receives streamed responses from the cluster.',
          x: 92,
          y: 132,
          tone: 'neutral',
        },
        {
          id: 'master',
          label: 'Master Node',
          sublabel: 'Python Scheduler',
          detail: 'Coordinates worker availability, routes prompt payloads, and aggregates inference results.',
          x: 350,
          y: 132,
          tone: 'accent',
        },
        {
          id: 'w1',
          label: 'Worker #1',
          sublabel: 'Docker · Ollama',
          detail: 'Isolated containerized runtime hosting local LLM weights for parallel inference execution.',
          x: 630,
          y: 48,
          tone: 'cyan',
        },
        {
          id: 'w2',
          label: 'Worker #2',
          sublabel: 'Docker · Ollama',
          detail: 'Balanced horizontal compute container handling delegated inference workloads autonomously.',
          x: 630,
          y: 132,
          tone: 'cyan',
        },
        {
          id: 'w3',
          label: 'Worker #N',
          sublabel: 'Docker · Ollama',
          detail: 'Horizontally scalable worker pool allowing seamless cluster expansion via Docker Compose.',
          x: 630,
          y: 216,
          tone: 'cyan',
        },
      ],
      edges: [
        { from: 'client', to: 'master', bidirectional: true, label: 'API Queue' },
        { from: 'master', to: 'w1', bidirectional: true, label: 'Dispatch' },
        { from: 'master', to: 'w2', bidirectional: true, label: 'Balance' },
        { from: 'master', to: 'w3', bidirectional: true, label: 'Scale Out' },
      ],
    },
  },
  {
    id: 'dual-ecu-door-locker',
    code: 'SYS-04 // EMBEDDED & RTOS',
    title: 'Dual-ECU Door Locker Security System',
    shortTitle: 'Dual-ECU RTOS Locker',
    role: 'Embedded Firmware Engineer',
    organization: 'Team Project - Ain Shams University',
    period: 'Oct 2025 – Feb 2026',
    location: 'Cairo, Egypt',
    category: 'embedded',
    featured: true,
    impactMetric: 'FreeRTOS + UART',
    impactLabel: 'Deterministic Dual-TM4C123 Real-Time Security Architecture',
    image: '/images/embedded-ecu.jpg',
    repoUrl: 'https://github.com/Michael124578/embededProject',
    summary:
      'Engineered a hardware-isolated two-microcontroller security architecture separating Human-Machine Interface (HMI) from Control execution over UART, powered by deterministic FreeRTOS scheduling and custom ISRs.',
    highlights: [
      'Implemented a secure access architecture separating two TM4C123 ARM Cortex-M4 microcontrollers into dedicated HMI and Control ECUs communicating over UART.',
      'Developed deterministic real-time task scheduling and execution utilizing FreeRTOS alongside custom-configured Interrupt Service Routines (ISRs).',
    ],
    techStack: ['C', 'FreeRTOS', 'TM4C123', 'UART', 'Custom ISRs', 'Embedded Systems'],
    architecture: {
      title: 'Isolated Dual-MCU Hardware Security Topology',
      description:
        'Physical separation of user keypad/LCD interface from lock actuation logic prevents direct tampering.',
      nodes: [
        {
          id: 'hmi',
          label: 'HMI ECU',
          sublabel: 'TM4C123 · Keypad/LCD',
          detail: 'Exterior microcontroller capturing PIN entry and rendering status prompts with zero direct lock access.',
          x: 92,
          y: 132,
          tone: 'accent',
        },
        {
          id: 'uart',
          label: 'Secure UART Bus',
          sublabel: 'Serial Protocol',
          detail: 'Framed asynchronous serial communication channel exchanging credentials and lock acknowledgements.',
          x: 315,
          y: 132,
          tone: 'cyan',
        },
        {
          id: 'ctrl',
          label: 'Control ECU',
          sublabel: 'TM4C123 · FreeRTOS',
          detail: 'Interior secure MCU running deterministic FreeRTOS tasks to verify passwords and trigger lockout timers.',
          x: 530,
          y: 70,
          tone: 'accent',
        },
        {
          id: 'isr',
          label: 'Custom ISRs',
          sublabel: 'Deterministic IRQs',
          detail: 'Low-latency hardware interrupt handlers synchronizing UART frames, timers, and alarm states.',
          x: 530,
          y: 196,
          tone: 'neutral',
        },
        {
          id: 'lock',
          label: 'Door Actuator',
          sublabel: 'Motor + Buzzer',
          detail: 'Executes physical bolt locking/unlocking and sounds tamper alerts upon consecutive failed attempts.',
          x: 682,
          y: 132,
          tone: 'emerald',
        },
      ],
      edges: [
        { from: 'hmi', to: 'uart', bidirectional: true, label: 'Credentials' },
        { from: 'uart', to: 'ctrl', bidirectional: true, label: 'Auth Frames' },
        { from: 'isr', to: 'ctrl', label: 'Hardware IRQ' },
        { from: 'ctrl', to: 'lock', label: 'Actuate' },
      ],
    },
  },
  {
    id: 'license-plate-recognition',
    code: 'SYS-05 // COMPUTER VISION',
    title: 'License Plate Recognition System',
    shortTitle: 'YOLO Plate Recognition',
    role: 'Computer Vision Engineer',
    organization: 'Team Project - Ain Shams University',
    period: 'Feb 2026 – Jun 2026',
    location: 'Cairo, Egypt',
    category: 'ai-robotics',
    impactMetric: 'Custom YOLO + CV',
    impactLabel: 'End-to-End Object Detection & Perspective Transform Pipeline',
    image: '/images/license-plate.jpg',
    repoUrl: 'https://github.com/Michael124578/Egyptian_Car_License_Plate_Detector',
    summary:
      'Built a complete end-to-end computer vision pipeline combining a custom-trained YOLO detector with geometric OpenCV pre-processing for accurate plate localization and character extraction.',
    highlights: [
      'Built an end-to-end computer vision pipeline utilizing a custom YOLO object detection model for robust license plate localization under varied angles.',
      'Implemented multi-stage image pre-processing in Python incorporating adaptive thresholding, contour detection, and perspective transformation.',
    ],
    techStack: ['Python', 'OpenCV', 'YOLO', 'PyTorch', 'Computer Vision'],
    architecture: {
      title: 'Multi-Stage Computer Vision Pipeline',
      description:
        'Raw vehicle imagery passes through custom YOLO localization and geometric deskewing prior to character decoding.',
      nodes: [
        {
          id: 'input',
          label: 'Vehicle Frame',
          sublabel: 'Raw Camera Input',
          detail: 'Unconstrained street imagery captured across varying lighting, angles, and motion conditions.',
          x: 92,
          y: 132,
          tone: 'neutral',
        },
        {
          id: 'yolo',
          label: 'Custom YOLO',
          sublabel: 'ROI Localization',
          detail: 'Fine-tuned YOLO object detector isolating license plate bounding boxes with high precision.',
          x: 295,
          y: 132,
          tone: 'accent',
        },
        {
          id: 'preproc',
          label: 'OpenCV Stage',
          sublabel: 'Threshold · Contours',
          detail: 'Adaptive thresholding and contour extraction isolate plate geometry from background noise.',
          x: 505,
          y: 68,
          tone: 'cyan',
        },
        {
          id: 'warp',
          label: 'Perspective Warp',
          sublabel: 'Deskew & Normalize',
          detail: 'Four-point homography flattens skewed plates into clean fronto-parallel rectangles.',
          x: 505,
          y: 198,
          tone: 'cyan',
        },
        {
          id: 'out',
          label: 'Localized Text',
          sublabel: 'Plate Extraction',
          detail: 'Clean segmented characters ready for high-accuracy automated vehicle identification.',
          x: 682,
          y: 132,
          tone: 'emerald',
        },
      ],
      edges: [
        { from: 'input', to: 'yolo', label: 'Detect' },
        { from: 'yolo', to: 'preproc', label: 'Crop ROI' },
        { from: 'preproc', to: 'warp', label: 'Corners' },
        { from: 'warp', to: 'out', label: 'Clean Plate' },
      ],
    },
  },
  {
    id: 'chrome-dino-rl',
    code: 'SYS-06 // REINFORCEMENT LEARNING',
    title: 'Chrome Dino AI Agent (Reinforcement Learning)',
    shortTitle: 'Q-Learning Dino Agent',
    role: 'Reinforcement Learning Developer',
    organization: 'Team Project - Ain Shams University',
    period: 'Nov 2025 – Jan 2026',
    location: 'Cairo, Egypt',
    category: 'ai-robotics',
    impactMetric: 'Autonomous RL',
    impactLabel: 'Self-Play Q-Learning with Optimized State-Space Representation',
    image: '/images/chrome-dino-rl.jpg?v=2',
    repoUrl: 'https://github.com/Michael124578/Dino-Q-Learning-Bot',
    summary:
      'Engineered an autonomous Q-Learning reinforcement learning agent that masters the accelerating Chrome Dino runner purely through automated self-play, shaped rewards, and compact state representation.',
    highlights: [
      'Developed an autonomous Q-Learning agent capable of mastering the Chrome Dino game via automated self-play loops and structured reward shaping.',
      'Optimized learning hyperparameters and state-space discretization to dramatically improve policy stability and achieve high scores in dynamic speed environments.',
    ],
    techStack: ['Python', 'Reinforcement Learning', 'Q-Learning', 'Machine Learning'],
    architecture: {
      title: 'Closed-Loop Q-Learning Self-Play Cycle',
      description:
        'Discrete state-space extractor feeds real-time obstacle distance and velocity into a tuned Bellman Q-table update loop.',
      nodes: [
        {
          id: 'env',
          label: 'Dino Environment',
          sublabel: 'Dynamic Obstacles',
          detail: 'Live accelerating runner environment with ground cacti, aerial pterodactyls, and increasing speed.',
          x: 112,
          y: 132,
          tone: 'neutral',
        },
        {
          id: 'state',
          label: 'State Encoder',
          sublabel: 'Compact Discretization',
          detail: 'Compresses distance, obstacle height, and game velocity into an efficient low-variance state representation.',
          x: 380,
          y: 54,
          tone: 'cyan',
        },
        {
          id: 'agent',
          label: 'Q-Learning Agent',
          sublabel: 'Bellman Policy',
          detail: 'Selects jump/duck/run actions via tuned ε-greedy exploration and updates Q-values through self-play.',
          x: 642,
          y: 132,
          tone: 'accent',
        },
        {
          id: 'reward',
          label: 'Reward Signal',
          sublabel: 'Survival + Score',
          detail: 'Shapes convergence by rewarding obstacle clearance and penalizing collisions immediately.',
          x: 380,
          y: 210,
          tone: 'emerald',
        },
      ],
      edges: [
        { from: 'env', to: 'state', label: 'Observation' },
        { from: 'state', to: 'agent', label: 'State s_t' },
        { from: 'agent', to: 'env', label: 'Action Policy' },
        { from: 'env', to: 'reward', label: 'Outcome' },
        { from: 'reward', to: 'agent', label: 'Reward r_t' },
      ],
    },
  },
  {
    id: 'library-management-java',
    code: 'SYS-07 // SOFTWARE ARCHITECTURE',
    title: 'Library Management System Application',
    shortTitle: 'Modular Java LMS',
    role: 'Java Software Engineer',
    organization: 'Team Project - Ain Shams University',
    period: 'Feb 2025 – Jun 2025',
    location: 'Cairo, Egypt',
    category: 'fullstack',
    impactMetric: 'Strict OOP',
    impactLabel: 'Low-Latency Persistence & Modular Java Architecture',
    image: '/images/java-lms.jpg?v=2',
    summary:
      'Built a clean, modular Java desktop application automating catalog inventory, member indexing, and borrowing workflows with strict OOP design patterns and latency-optimized persistence.',
    highlights: [
      'Built a desktop application automating library inventory, member indexing, and borrowing records using a clean modular Java architecture.',
      'Applied strict OOP design patterns and optimized data persistence structures to minimize database transaction latency.',
    ],
    techStack: ['Java', 'SQL', 'OOP Design Patterns', 'IntelliJ', 'Git'],
    architecture: {
      title: 'Layered Modular OOP Application',
      description:
        'Strict separation between desktop presentation, design-pattern service controllers, and indexed persistence.',
      nodes: [
        {
          id: 'ui',
          label: 'Desktop Client',
          sublabel: 'Catalog & Members',
          detail: 'Intuitive librarian desktop interface managing book checkouts, returns, and member lookup.',
          x: 105,
          y: 132,
          tone: 'neutral',
        },
        {
          id: 'patterns',
          label: 'OOP Service Core',
          sublabel: 'Factory · Strategy · DAO',
          detail: 'Decoupled Java business logic enforcing SOLID principles and clean architectural maintainability.',
          x: 370,
          y: 132,
          tone: 'accent',
        },
        {
          id: 'index',
          label: 'Indexing Engine',
          sublabel: 'Fast Lookups',
          detail: 'In-memory indexed structures accelerating catalog search and member borrowing validation.',
          x: 635,
          y: 68,
          tone: 'cyan',
        },
        {
          id: 'db',
          label: 'Persistence Layer',
          sublabel: 'Low-Latency SQL',
          detail: 'Optimized transactional storage structures minimizing read/write latency for inventory updates.',
          x: 635,
          y: 198,
          tone: 'emerald',
        },
      ],
      edges: [
        { from: 'ui', to: 'patterns', bidirectional: true, label: 'Commands' },
        { from: 'patterns', to: 'index', bidirectional: true, label: 'Fast Index' },
        { from: 'patterns', to: 'db', bidirectional: true, label: 'DAO Layer' },
      ],
    },
  },
];

export const INDUSTRY_TRAINING: TrainingItem[] = [
  {
    id: 'huawei-big-data',
    title: 'Big Data Engineering Residency',
    organization: 'Huawei & National Telecommunication Institute (NTI)',
    period: 'Jul 2025 – Aug 2025',
    badge: 'HCIA-Big Data V3.5',
    highlights: [
      'Completed an intensive technical training program focused on distributed storage, parallel processing, and enterprise Big Data architecture.',
      'Utilized Apache Hadoop, Apache Spark, and HDFS to design scalable data pipelines and efficiently process large unstructured datasets.',
    ],
    skills: ['Apache Hadoop', 'Apache Spark', 'HDFS', 'Distributed Systems', 'Big Data', 'Python', 'SQL'],
  },
  {
    id: 'huawei-ai',
    title: 'Artificial Intelligence & Deep Learning Residency',
    organization: 'Huawei & National Telecommunication Institute (NTI)',
    period: 'Jan 2025 – Feb 2025',
    badge: 'HCIA-AI V3.5',
    highlights: [
      'Finished an intensive machine learning and deep learning residency centered on the design and production deployment of neural architectures.',
      'Deployed computer vision models for real-time object detection using TensorFlow and PyTorch while systematically optimizing hyperparameters.',
    ],
    skills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'Computer Vision', 'Python', 'Machine Learning'],
  },
];

export const EDUCATION = [
  {
    institution: 'Ain Shams University x University of East London (UEL)',
    faculty: 'Faculty of Engineering - Dual Degree Program',
    concentration: 'Computer Engineering and Software Systems (CESS)',
    location: 'Cairo, Egypt',
    period: 'Expected Graduation: May 2027',
    metric: 'GPA 3.18 / 4.00',
    courseworkGroups: [
      {
        label: 'AI, Data & Vision',
        courses: [
          'Artificial Intelligence',
          'Machine Learning',
          'Deep Learning',
          'Computer Vision',
          'Natural Language Processing',
          'Big-Data Analysis',
          'Probability and Statistics',
        ],
      },
      {
        label: 'Systems, Hardware & Networks',
        courses: [
          'RTOS and Embedded Systems',
          'Computer Organization and Architecture',
          'Control Engineering',
          'Distributed Computing',
          'Computer Networks',
          'Database Systems',
        ],
      },
      {
        label: 'Software Engineering & CS Core',
        courses: [
          'Data Structures and Algorithms',
          'Design and Analysis of Algorithms',
          'Object-Oriented Programming',
          'Advanced Computer Programming',
          'Software Design Patterns',
          'Software Testing, Validation, and Verification',
          'Software Project Management',
          'Web Development',
          'Mobile Programming',
        ],
      },
    ],
  },
  {
    institution: 'Collège de la Sainte Famille (Jésuites)',
    faculty: 'General Secondary Degree (Francophone Honors Institution)',
    concentration: 'Mathematics & Science Track',
    location: 'Cairo, Egypt',
    period: 'Sep 2008 – Jul 2022',
    metric: 'Grade: 84.15%',
    courseworkGroups: [],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-erc',
    title: 'Space Cert and ERC Competition',
    issuer: 'Ain Shams University & European Space Foundation',
    period: 'Sep 2025 – Sep 2026',
    domain: 'Robotics & Space',
  },
  {
    id: 'cert-waii',
    title: 'WAII Plus E-Learning Program',
    issuer: 'Ain Shams University, Rashpetco & Burullus Companies',
    period: 'Sep 2025 – Aug 2026',
    domain: 'Full-Stack & Impact',
  },
  {
    id: 'cert-hcia-bd',
    title: 'HCIA-Big Data V3.5 (Big Data)',
    issuer: 'Huawei & National Telecommunication Institute (NTI)',
    period: 'Jul 2025 – Aug 2025',
    domain: 'AI & Big Data',
  },
  {
    id: 'cert-wharton',
    title: 'Introduction to Financial Accounting',
    issuer: 'Wharton, University of Pennsylvania (Philadelphia)',
    period: 'Jul 2025',
    domain: 'Business',
  },
  {
    id: 'cert-hcia-ai',
    title: 'HCIA-AI V3.5 (Artificial Intelligence)',
    issuer: 'Huawei & National Telecommunication Institute (NTI)',
    period: 'Jan 2025 – Feb 2025',
    domain: 'AI & Big Data',
  },
  {
    id: 'cert-edges',
    title: 'Embedded Systems Engineering',
    issuer: 'Edges Academy',
    period: 'Aug 2024 – Sep 2024',
    domain: 'Embedded',
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface PublicRepoEvidence {
  name: string;
  label: string;
  url: string;
  skills: string[];
}

export const PUBLIC_REPO_EVIDENCE: PublicRepoEvidence[] = [
  {
    name: 'Smart_Parking_Garage_System_Gate_Project',
    label: 'Smart Parking Gate (Tiva-C + FreeRTOS)',
    url: 'https://github.com/Michael124578/Smart_Parking_Garage_System_Gate_Project',
    skills: ['C', 'FreeRTOS', 'TM4C123', 'Embedded Systems'],
  },
  {
    name: 'Automata_Project',
    label: 'Automata Theory Interactive JavaFX Suite',
    url: 'https://github.com/Michael124578/Automata_Project',
    skills: ['Java', 'C', 'Problem Solving', 'Software Development'],
  },
  {
    name: 'Egyptian_Car_License_Plate_Detector',
    label: 'Egyptian Car ALPR (YOLO + OpenCV)',
    url: 'https://github.com/Michael124578/Egyptian_Car_License_Plate_Detector',
    skills: ['Python', 'YOLO', 'OpenCV', 'PyTorch'],
  },
  {
    name: 'Dino-Q-Learning-Bot',
    label: 'Chrome Dino Q-Learning RL Bot',
    url: 'https://github.com/Michael124578/Dino-Q-Learning-Bot',
    skills: ['Python', 'OpenCV', 'Machine Learning'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-data',
    label: 'AI, Machine Learning & Data Analytics',
    description: 'Deep learning, computer vision, distributed LLMs & Big Data pipelines',
    items: ['Python', 'SQL', 'PyTorch', 'TensorFlow', 'OpenCV', 'YOLO', 'Apache Spark', 'Apache Hadoop', 'HDFS', 'Ollama', 'Excel (Proficient)'],
  },
  {
    id: 'languages',
    label: 'Systems & Hardware Languages',
    description: 'From HDL silicon synthesis to embedded C/C++, Java & web scripts',
    items: ['C++', 'C', 'Java', 'JS', 'HTML', 'CSS', 'MATLAB', 'VHDL', 'Verilog'],
  },
  {
    id: 'frameworks',
    label: 'Web, Robotics & RTOS Frameworks',
    description: 'Production stacks across MERN, ROS2 autonomy & real-time firmware',
    items: ['React', 'Node.js', 'Express', 'MongoDB', 'ROS2', 'ROS Melodic', 'FreeRTOS'],
  },
  {
    id: 'infrastructure',
    label: 'Tools, Containers & Engineering Strengths',
    description: 'Reproducible Linux runtimes, FPGA toolchains & executive communication',
    items: ['Docker', 'Singularity', 'Linux/WSL', 'Git', 'Xilinx', 'VS Code', 'IntelliJ', 'Problem Solving', 'Team Collaboration', 'Communication'],
  },
];

export const SPOKEN_LANGUAGES = [
  { language: 'Arabic', level: 'Native', certification: 'Mother Tongue', percent: 100 },
  { language: 'English', level: 'Upper Intermediate / Academic', certification: 'IELTS B2 Academic', percent: 86 },
  { language: 'French', level: 'Upper Intermediate', certification: 'DELF B2 · Jésuites Alumnus', percent: 84 },
];

export const EXTRACURRICULARS: ExtracurricularItem[] = [
  {
    id: 'edugate',
    title: 'Edugate University Fair',
    role: 'University Representative',
    period: 'Nov 2025 – Dec 2025',
    metric: '500+ Prospective Students',
    details: [
      'Served as primary institutional ambassador to 500+ prospective students at Egypt’s premier educational exhibition.',
      'Provided detailed consultations on engineering pathways and the dual-degree structure with the University of East London.',
    ],
  },
  {
    id: 'american-workshop',
    title: 'American Workshop',
    role: 'Cultural Facilitator',
    period: 'Nov 2020 – May 2021',
    metric: '30+ International Students',
    details: [
      'Facilitated a cross-cultural exchange program reaching over 30 American students at Saint Luis School.',
      'Shared insights on Egyptian traditions and history through interactive presentations and hands-on activities.',
    ],
  },
  {
    id: 'chess',
    title: 'Competitive Chess',
    role: 'Active Rated Player (Chess.com)',
    period: 'Jun 2014 – Ongoing',
    metric: '1436 Peak Rapid Rating',
    details: [
      'Over a decade of competitive strategic play, maintaining an active online profile with a peak Rapid rating of 1436 on Chess.com.',
    ],
    interactiveType: 'chess',
  },
  {
    id: 'tennis',
    title: 'Club Tennis',
    role: 'Official Club Player',
    period: 'Jan 2010 – Nov 2014',
    metric: 'Smash Tennis Academy',
    details: [
      'Competed actively as an official club tennis player with the Smash Tennis Academy Sporting Club.',
    ],
  },
];
