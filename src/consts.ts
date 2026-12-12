export const SITE = {
  name: 'Mrinal Deb',
  title: 'Mrinal Deb · Software Engineer',
  role: 'Software Engineer at Microsoft',
  description:
    'Software engineer at Microsoft building AI agents and security automation. Writing about agents, RAG, evals, and the decisions that compound.',
  email: 'mrinalenquiry@gmail.com',
  phone: '+91 95405 32841',
  location: 'Hyderabad, India',
  resume: '/Mrinal_Deb_Resume.pdf',
};

export const LINKS = {
  github: 'https://github.com/mrinal-rangers',
  linkedin: 'https://www.linkedin.com/in/mrinal-deb/',
  x: 'https://x.com/Mrinal_Deb_',
  leetcode: 'https://leetcode.com/u/mrinal_rewa/',
  email: `mailto:${SITE.email}`,
  phone: 'tel:+919540532841',
};

export const CONTACTS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'X', href: LINKS.x },
  { label: 'LeetCode', href: LINKS.leetcode },
  { label: 'Email', href: LINKS.email },
  { label: SITE.phone, href: LINKS.phone },
];

export const SECTIONS = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#writing', label: 'Writing' },
  { href: '/blog', label: 'Blog' },
];

export const CATEGORIES = [
  { id: 'technical', label: 'Technical' },
  { id: 'non-technical', label: 'Non-Technical' },
] as const;
