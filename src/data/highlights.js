import { Award, BarChart3, Briefcase, Github, PieChart, Trophy } from 'lucide-react';

export const RECOGNITION = [
  {
    id: 'nptel-social',
    title: 'NPTEL Social Networks',
    subtitle: 'Elite + Silver',
    category: 'Certification',
    icon: Award,
  },
  {
    id: 'nptel-iot',
    title: 'NPTEL IoT',
    subtitle: 'Certification',
    category: 'Certification',
    icon: Award,
  },
  {
    id: 'java-internship',
    title: 'Full Stack Java Internship',
    subtitle: 'Hands-on backend + frontend training',
    category: 'Internship',
    icon: Briefcase,
  },
  {
    id: 'tableau',
    title: 'Tableau Certification',
    subtitle: 'Data visualization',
    category: 'Certification',
    icon: BarChart3,
  },
  {
    id: 'powerbi',
    title: 'Power BI Certification',
    subtitle: 'Business intelligence',
    category: 'Certification',
    icon: PieChart,
  },
  {
    id: 'hexaware',
    title: 'Hexaware Codathon',
    subtitle: 'Competitive coding round',
    category: 'Competition',
    icon: Trophy,
  },
  {
    id: 'technoverse',
    title: 'Technoverse Hackathon',
    subtitle: '24-hour build sprint',
    category: 'Hackathon',
    icon: Trophy,
  },
  {
    id: 'sns-webathon',
    title: 'SNS Webathon',
    subtitle: 'Web development challenge',
    category: 'Hackathon',
    icon: Trophy,
  },
];

// Rendered as slightly richer "profile" cards rather than plain info rows.
export const PROFILE_CARDS = [
  {
    id: 'github',
    icon: Github,
    title: 'GitHub Profile',
    subtitle: 'Open Source & Projects',
    href: 'https://github.com/RithikaMS25',
    stat1: { label: 'Public Repos', value: '20+' },
    stat2: { label: 'Contributions', value: 'Active' },
  },
  {
    id: 'leetcode',
    icon: null, // custom glyph rendered in component
    title: 'LeetCode Profile',
    subtitle: '300+ Problems Solved',
    href: 'https://leetcode.com/u/p9Kq19cVl6/',
    stat1: { label: 'Problems Solved', value: '300+' },
    stat2: { label: 'Streak', value: '100-Day' },
  },
];
