import { Calendar, Flame, GraduationCap, Sigma, Trophy } from 'lucide-react';

export const STATS = [
  { id: 'dsa', value: 300, suffix: '+', label: 'Problems Solved', icon: Sigma },
  { id: 'streak', value: 100, suffix: '-Day', label: 'LeetCode Streak', icon: Flame },
  { id: 'cgpa', value: 8.43, suffix: '', label: 'Current CGPA', icon: GraduationCap, decimals: 2 },
  { id: 'btech', value: null, display: '2023–2027', label: 'B.Tech AI & DS', icon: Calendar },
 // { id: 'hackathons', value: 2, suffix: '+', label: 'Hackathons Participated', icon: Trophy },
];
