import { Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export const AVAILABILITY = [
  'Available for internships',
  'Open to full-time opportunities',
  'Interested in AI, Full Stack and Software Development',
];

export const CONTACT_ROWS = [
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    value: 'vysurithi@example.com',
    href: 'mailto:vysurithi@example.com',
  },
  
  {
    id: 'location',
    icon: MapPin,
    label: 'Location',
    value: 'Coimbatore, India',
    href: null,
  },
  {
    id: 'resume',
    icon: Download,
    label: 'Resume',
    value: 'Download PDF',
    href: '/resume.pdf',
    download: true,
  },
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    value: 'github.com/RithikaMS25',
    href: 'https://github.com/RithikaMS25',
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/rithika-m-s',
    href: 'https://linkedin.com/in/rithika-m-s',
  },
];

// LeetCode uses a custom glyph elsewhere (lucide has no brand icon) — kept as a plain row.
export const LEETCODE_URL = 'https://leetcode.com/u/p9Kq19cVl6/';
