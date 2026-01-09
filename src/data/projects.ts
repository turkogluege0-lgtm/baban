export interface Project {
  id: string;
  title: string;
  type: 'Software' | 'AI' | 'Engineering' | 'Design' | 'Other';
  description: string;
  studentId: string;
  tags: string[];
  views: number;
  likes: number;
  featured: boolean;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Resume Analyzer',
    type: 'AI',
    description: 'Machine learning model that analyzes resumes and provides optimization suggestions using NLP.',
    studentId: '1',
    tags: ['AI', 'NLP', 'Python', 'TensorFlow'],
    views: 1247,
    likes: 89,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '2',
    title: 'Smart Home IoT Dashboard',
    type: 'Engineering',
    description: 'Real-time dashboard for monitoring and controlling IoT devices with energy optimization.',
    studentId: '2',
    tags: ['IoT', 'Arduino', 'React', 'WebSocket'],
    views: 892,
    likes: 67,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '3',
    title: 'E-Commerce Platform',
    type: 'Software',
    description: 'Full-stack online marketplace with payment integration, inventory management, and analytics.',
    studentId: '3',
    tags: ['WebDev', 'React', 'Node.js', 'MongoDB'],
    views: 1523,
    likes: 102,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '4',
    title: 'Mobile Fitness Tracker',
    type: 'Design',
    description: 'Beautiful UI/UX design for a fitness tracking app with social features and gamification.',
    studentId: '4',
    tags: ['UI/UX', 'Figma', 'Mobile', 'Design'],
    views: 743,
    likes: 54,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '5',
    title: 'Blockchain Voting System',
    type: 'Software',
    description: 'Secure and transparent voting platform using blockchain technology and smart contracts.',
    studentId: '5',
    tags: ['Blockchain', 'Solidity', 'Web3', 'React'],
    views: 2104,
    likes: 156,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '6',
    title: 'Object Detection for Autonomous Vehicles',
    type: 'AI',
    description: 'Real-time object detection system using computer vision for self-driving car applications.',
    studentId: '6',
    tags: ['AI', 'ComputerVision', 'Python', 'YOLO'],
    views: 1876,
    likes: 134,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '7',
    title: 'Social Media Analytics Tool',
    type: 'Software',
    description: 'Analytics platform that tracks engagement metrics across multiple social media platforms.',
    studentId: '7',
    tags: ['WebDev', 'APIs', 'DataViz', 'React'],
    views: 654,
    likes: 42,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '8',
    title: 'Sustainable Architecture Portfolio',
    type: 'Design',
    description: 'Portfolio of eco-friendly building designs with 3D renderings and sustainability metrics.',
    studentId: '8',
    tags: ['Architecture', '3D', 'Sustainability', 'Design'],
    views: 432,
    likes: 38,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '9',
    title: 'Medical Diagnosis Assistant',
    type: 'AI',
    description: 'AI system that assists doctors in diagnosing diseases from medical images and patient data.',
    studentId: '9',
    tags: ['AI', 'Healthcare', 'DeepLearning', 'Python'],
    views: 1956,
    likes: 145,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '10',
    title: 'Weather Prediction Model',
    type: 'AI',
    description: 'Machine learning model for accurate weather forecasting using historical climate data.',
    studentId: '10',
    tags: ['AI', 'DataScience', 'Python', 'ML'],
    views: 823,
    likes: 61,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '11',
    title: 'Robotics Arm Controller',
    type: 'Engineering',
    description: 'Precision control system for industrial robotic arm with machine vision integration.',
    studentId: '11',
    tags: ['Robotics', 'Engineering', 'C++', 'ROS'],
    views: 1234,
    likes: 87,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '12',
    title: 'Language Learning App',
    type: 'Software',
    description: 'Interactive platform for learning languages with AI-powered pronunciation feedback.',
    studentId: '12',
    tags: ['WebDev', 'AI', 'React', 'SpeechRecognition'],
    views: 1045,
    likes: 73,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '13',
    title: 'Quantum Computing Simulator',
    type: 'Software',
    description: 'Educational simulator for quantum algorithms with interactive visualizations.',
    studentId: '13',
    tags: ['QuantumComputing', 'Python', 'Research', 'Education'],
    views: 567,
    likes: 41,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '14',
    title: 'Brand Identity System',
    type: 'Design',
    description: 'Complete brand identity design including logo, color palette, and brand guidelines.',
    studentId: '14',
    tags: ['Branding', 'GraphicDesign', 'Illustrator', 'Design'],
    views: 789,
    likes: 56,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '15',
    title: 'Drone Delivery System',
    type: 'Engineering',
    description: 'Autonomous drone navigation system for package delivery with obstacle avoidance.',
    studentId: '15',
    tags: ['Drones', 'Engineering', 'AI', 'Navigation'],
    views: 1678,
    likes: 112,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '16',
    title: 'Cybersecurity Threat Detector',
    type: 'Software',
    description: 'Real-time network monitoring system that detects and responds to security threats.',
    studentId: '16',
    tags: ['Cybersecurity', 'Networking', 'Python', 'ML'],
    views: 1432,
    likes: 98,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '17',
    title: 'Virtual Reality Art Gallery',
    type: 'Design',
    description: 'Immersive VR experience for exploring digital art collections in 3D space.',
    studentId: '17',
    tags: ['VR', '3D', 'Unity', 'Design'],
    views: 923,
    likes: 67,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '18',
    title: 'Sentiment Analysis Platform',
    type: 'AI',
    description: 'NLP tool that analyzes customer feedback and social media sentiment in real-time.',
    studentId: '18',
    tags: ['AI', 'NLP', 'DataScience', 'Python'],
    views: 1123,
    likes: 84,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '19',
    title: 'Music Generation AI',
    type: 'AI',
    description: 'Neural network that composes original music based on genre and mood preferences.',
    studentId: '19',
    tags: ['AI', 'Music', 'DeepLearning', 'Python'],
    views: 2345,
    likes: 178,
    featured: true,
    demoUrl: '#'
  },
  {
    id: '20',
    title: 'Sustainable Energy Monitor',
    type: 'Engineering',
    description: 'System for tracking and optimizing renewable energy usage in smart buildings.',
    studentId: '20',
    tags: ['Engineering', 'IoT', 'Sustainability', 'DataViz'],
    views: 876,
    likes: 63,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '21',
    title: 'Recipe Recommendation Engine',
    type: 'AI',
    description: 'AI-powered app that suggests recipes based on available ingredients and dietary preferences.',
    studentId: '1',
    tags: ['AI', 'WebDev', 'React', 'API'],
    views: 1456,
    likes: 95,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '22',
    title: 'Augmented Reality Shopping',
    type: 'Software',
    description: 'AR application that lets users visualize furniture and products in their home before buying.',
    studentId: '2',
    tags: ['AR', 'Mobile', 'iOS', '3D'],
    views: 1789,
    likes: 124,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '23',
    title: 'Traffic Flow Optimization',
    type: 'Engineering',
    description: 'AI-based system for optimizing traffic light timing to reduce congestion in cities.',
    studentId: '3',
    tags: ['AI', 'Engineering', 'Simulation', 'Python'],
    views: 1034,
    likes: 76,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '24',
    title: 'Podcast Transcription Tool',
    type: 'Software',
    description: 'Automated transcription and summarization tool for podcasts using speech recognition.',
    studentId: '4',
    tags: ['WebDev', 'AI', 'API', 'Node.js'],
    views: 687,
    likes: 49,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '25',
    title: 'Personal Finance Manager',
    type: 'Software',
    description: 'App for tracking expenses, budgeting, and financial goal setting with AI insights.',
    studentId: '5',
    tags: ['WebDev', 'React', 'FinTech', 'AI'],
    views: 1567,
    likes: 107,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '26',
    title: 'Motion Graphics Showreel',
    type: 'Design',
    description: 'Portfolio of animated graphics and visual effects for advertising and social media.',
    studentId: '6',
    tags: ['Design', 'Animation', 'AfterEffects', 'Video'],
    views: 543,
    likes: 39,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '27',
    title: 'Educational Game Platform',
    type: 'Software',
    description: 'Gamified learning platform for K-12 education with progress tracking and rewards.',
    studentId: '7',
    tags: ['WebDev', 'Education', 'React', 'Gamification'],
    views: 934,
    likes: 68,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '28',
    title: 'Smart Irrigation System',
    type: 'Engineering',
    description: 'IoT-based automated irrigation system that optimizes water usage based on soil moisture.',
    studentId: '8',
    tags: ['IoT', 'Engineering', 'Sustainability', 'Arduino'],
    views: 756,
    likes: 54,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '29',
    title: 'Code Review Assistant',
    type: 'AI',
    description: 'AI tool that automatically reviews code for bugs, security issues, and best practices.',
    studentId: '9',
    tags: ['AI', 'DevTools', 'Python', 'CodeQuality'],
    views: 1876,
    likes: 132,
    featured: false,
    demoUrl: '#'
  },
  {
    id: '30',
    title: 'Minimalist UI Kit',
    type: 'Design',
    description: 'Comprehensive design system with reusable components for modern web applications.',
    studentId: '10',
    tags: ['Design', 'UI/UX', 'Figma', 'DesignSystem'],
    views: 1234,
    likes: 89,
    featured: false,
    demoUrl: '#'
  }
];
