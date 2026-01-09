export interface Company {
  id: string;
  name: string;
  industry: string;
  description: string;
  logo: string;
}

export const companies: Company[] = [
  {
    id: '1',
    name: 'TechVision Inc',
    industry: 'Software',
    description: 'Leading software company building next-generation cloud solutions',
    logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '2',
    name: 'AI Dynamics',
    industry: 'Artificial Intelligence',
    description: 'Pioneering AI research and development firm',
    logo: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '3',
    name: 'GreenTech Solutions',
    industry: 'Clean Energy',
    description: 'Sustainable technology for a better future',
    logo: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '4',
    name: 'DesignHub Studio',
    industry: 'Design',
    description: 'Award-winning design agency for digital products',
    logo: 'https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '5',
    name: 'RoboTech Industries',
    industry: 'Robotics',
    description: 'Advanced robotics and automation systems',
    logo: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '6',
    name: 'CloudScale Systems',
    industry: 'Cloud Computing',
    description: 'Enterprise cloud infrastructure and services',
    logo: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '7',
    name: 'DataFlow Analytics',
    industry: 'Data Science',
    description: 'Big data analytics and business intelligence',
    logo: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '8',
    name: 'SecureNet Systems',
    industry: 'Cybersecurity',
    description: 'Enterprise security solutions and threat intelligence',
    logo: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];
