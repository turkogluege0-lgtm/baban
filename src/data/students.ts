export interface Student {
  id: string;
  name: string;
  university: string;
  major: string;
  year: string;
  bio: string;
  skills: string[];
  avatar: string;
  projectIds: string[];
}

export const students: Student[] = [
  {
    id: '1',
    name: 'Emma Chen',
    university: 'MIT',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'Passionate about AI and machine learning. Experienced in building intelligent systems that solve real-world problems.',
    skills: ['Python', 'TensorFlow', 'NLP', 'React', 'Data Science'],
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['1', '21']
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    university: 'Stanford',
    major: 'Electrical Engineering',
    year: 'Senior',
    bio: 'IoT enthusiast with a focus on sustainable technology. Love creating smart systems that improve everyday life.',
    skills: ['Arduino', 'IoT', 'React', 'Python', 'Hardware Design'],
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['2', '22']
  },
  {
    id: '3',
    name: 'Sarah Williams',
    university: 'UC Berkeley',
    major: 'Software Engineering',
    year: 'Senior',
    bio: 'Full-stack developer with expertise in building scalable web applications. Passionate about clean code and user experience.',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'AWS'],
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['3', '23']
  },
  {
    id: '4',
    name: 'Alex Rodriguez',
    university: 'RISD',
    major: 'Digital Media Design',
    year: 'Junior',
    bio: 'UI/UX designer focused on creating intuitive and beautiful digital experiences. Believer in design thinking.',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'Design Systems', 'User Research'],
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['4', '24']
  },
  {
    id: '5',
    name: 'David Kim',
    university: 'Carnegie Mellon',
    major: 'Computer Science',
    year: 'Senior',
    bio: 'Blockchain developer and Web3 enthusiast. Building the decentralized future one smart contract at a time.',
    skills: ['Solidity', 'Web3', 'React', 'Blockchain', 'Smart Contracts'],
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['5', '25']
  },
  {
    id: '6',
    name: 'Priya Patel',
    university: 'Georgia Tech',
    major: 'Computer Science',
    year: 'Junior',
    bio: 'Specializing in computer vision and autonomous systems. Excited about the future of AI in transportation.',
    skills: ['Python', 'Computer Vision', 'Deep Learning', 'OpenCV', 'PyTorch'],
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['6', '26']
  },
  {
    id: '7',
    name: 'James Anderson',
    university: 'University of Washington',
    major: 'Information Systems',
    year: 'Sophomore',
    bio: 'Data analytics enthusiast with a passion for turning data into actionable insights through visualization.',
    skills: ['JavaScript', 'React', 'APIs', 'Data Visualization', 'D3.js'],
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['7', '27']
  },
  {
    id: '8',
    name: 'Olivia Martinez',
    university: 'Cornell',
    major: 'Architecture',
    year: 'Senior',
    bio: 'Sustainable design advocate combining architecture with technology to create eco-friendly solutions.',
    skills: ['AutoCAD', '3D Modeling', 'Sustainability', 'Design', 'Rendering'],
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['8', '28']
  },
  {
    id: '9',
    name: 'Ryan Thompson',
    university: 'Johns Hopkins',
    major: 'Biomedical Engineering',
    year: 'Graduate',
    bio: 'Applying AI to healthcare challenges. Focused on making medical diagnosis more accurate and accessible.',
    skills: ['Python', 'Deep Learning', 'Healthcare Tech', 'TensorFlow', 'Research'],
    avatar: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['9', '29']
  },
  {
    id: '10',
    name: 'Sophia Lee',
    university: 'CalTech',
    major: 'Applied Physics',
    year: 'Junior',
    bio: 'Data scientist with a background in physics. Love using machine learning to solve complex scientific problems.',
    skills: ['Python', 'Machine Learning', 'Data Science', 'R', 'Statistics'],
    avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['10', '30']
  },
  {
    id: '11',
    name: 'Ethan Brown',
    university: 'University of Michigan',
    major: 'Robotics',
    year: 'Senior',
    bio: 'Robotics engineer passionate about automation and industrial applications of intelligent machines.',
    skills: ['C++', 'ROS', 'Robotics', 'Control Systems', 'Machine Vision'],
    avatar: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['11']
  },
  {
    id: '12',
    name: 'Isabella Garcia',
    university: 'NYU',
    major: 'Linguistics & CS',
    year: 'Junior',
    bio: 'Combining my love for languages with technology. Building tools that break down communication barriers.',
    skills: ['JavaScript', 'React', 'NLP', 'AI', 'UX Design'],
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['12']
  },
  {
    id: '13',
    name: 'Nathan Wright',
    university: 'MIT',
    major: 'Physics',
    year: 'Graduate',
    bio: 'Quantum computing researcher making complex quantum concepts accessible through interactive simulations.',
    skills: ['Python', 'Quantum Computing', 'Physics', 'Research', 'Education'],
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['13']
  },
  {
    id: '14',
    name: 'Ava Wilson',
    university: 'Parsons',
    major: 'Graphic Design',
    year: 'Senior',
    bio: 'Brand designer with a minimalist aesthetic. Creating cohesive visual identities for modern brands.',
    skills: ['Illustrator', 'Branding', 'Typography', 'Design', 'Creative Direction'],
    avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['14']
  },
  {
    id: '15',
    name: 'Lucas Moore',
    university: 'Georgia Tech',
    major: 'Aerospace Engineering',
    year: 'Senior',
    bio: 'Drone technology specialist working on the future of autonomous delivery and transportation systems.',
    skills: ['Drones', 'Autonomous Systems', 'Python', 'Engineering', 'Navigation'],
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['15']
  },
  {
    id: '16',
    name: 'Maya Jackson',
    university: 'Carnegie Mellon',
    major: 'Cybersecurity',
    year: 'Junior',
    bio: 'Security researcher focused on protecting systems from evolving cyber threats using AI-powered detection.',
    skills: ['Cybersecurity', 'Python', 'Network Security', 'Machine Learning', 'Penetration Testing'],
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['16']
  },
  {
    id: '17',
    name: 'Daniel Taylor',
    university: 'USC',
    major: 'Digital Arts',
    year: 'Senior',
    bio: 'VR artist creating immersive experiences that blend technology and art in virtual spaces.',
    skills: ['Unity', 'VR', '3D Modeling', 'Design', 'Interactive Media'],
    avatar: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['17']
  },
  {
    id: '18',
    name: 'Chloe Anderson',
    university: 'Stanford',
    major: 'Data Science',
    year: 'Junior',
    bio: 'NLP specialist helping businesses understand customer sentiment and feedback at scale.',
    skills: ['Python', 'NLP', 'Data Science', 'Machine Learning', 'Text Analytics'],
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['18']
  },
  {
    id: '19',
    name: 'Liam Martinez',
    university: 'Berklee',
    major: 'Music Technology',
    year: 'Senior',
    bio: 'Music technologist exploring the intersection of AI and creative composition. Building tools for musicians.',
    skills: ['Python', 'Deep Learning', 'Music Theory', 'Audio Processing', 'AI'],
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['19']
  },
  {
    id: '20',
    name: 'Zoe Harris',
    university: 'UC Berkeley',
    major: 'Environmental Engineering',
    year: 'Graduate',
    bio: 'Sustainability engineer using IoT and data analytics to optimize renewable energy systems.',
    skills: ['IoT', 'Data Analytics', 'Sustainability', 'Engineering', 'Python'],
    avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    projectIds: ['20']
  }
];
