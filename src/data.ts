// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Shani Yadav',
  firstName: 'Shani',
  role: 'Software Development Engineer I',
  roleShort: 'SDE-1 · Frontend',
  location: 'India',
  hometown: 'Jaunpur, Uttar Pradesh',
  timezone: 'Asia/Kolkata',
  email: 'yshani477@gmail.com',
  photo: 'shani.jpg',
  resume: 'https://drive.google.com/file/d/1_WdT4EA3iyvNrW1XVzUtBE0SxLzxjwWs/view?usp=drivesdk',
  tagline:
    'I build fast, responsive trading interfaces at CoinSwitch — UI that feels calm even when markets aren’t.',
  about: [
    'I’m a frontend engineer who cares about the details users feel but rarely notice: a layout that doesn’t shift, a price that updates without a stutter, a form that tells you exactly what went wrong.',
    'At CoinSwitch I work on CoinSwitch Pro — the Futures, Options and Spot trading screens — plus the Affiliate Program and SEO pages for coinswitch.co. Day to day that means React, Next.js and Redux, reusable components, and close work with product, design and backend.',
    'Outside of work I sharpen my fundamentals with DSA, and I can debug a bug faster with chai in hand ☕.',
  ],
  available: true,
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/shaniyadav99', handle: '@shaniyadav99' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shani-yadav-041247225/', handle: 'shani-yadav' },
  { label: 'LeetCode', href: 'https://leetcode.com/yshani477', handle: 'yshani477' },
  { label: 'Email', href: 'mailto:yshani477@gmail.com', handle: 'yshani477@gmail.com' },
]

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  summary: string
  points: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: 'CoinSwitch',
    role: 'Software Development Engineer I — Frontend',
    period: 'Jun 2025 — Present',
    location: 'India',
    summary:
      'Building trading interfaces for CoinSwitch Pro and growth features for one of India’s largest crypto platforms.',
    points: [
      'Developed and enhanced CoinSwitch Pro trading interfaces across Futures, Options and Spot markets.',
      'Built scalable, responsive frontend features for the Affiliate Program product.',
      'Shipped multiple SEO-optimised pages for coinswitch.co to improve search visibility and performance.',
      'Improved UI performance and responsive behaviour across devices.',
      'Built reusable, maintainable components and partnered with product, design and backend to ship user-facing features.',
    ],
    stack: ['React', 'Next.js', 'JavaScript', 'Redux', 'SEO'],
  },
]

export const education = [
  {
    school: 'Masai School',
    degree: 'Full Stack Web Development',
    period: 'Sep 2024 — May 2025',
    note: 'Intensive program · B-43 Hackathon · B-41 Speaking Marathon',
  },
  {
    school: 'Kanpur Institute of Higher Education',
    degree: 'Bachelor of Computer Applications',
    period: 'Oct 2021 — Jun 2024',
    note: 'GPA 7.66 / 10 · Data Structures & Algorithms',
  },
]

export type Project = {
  title: string
  blurb: string
  description: string
  stack: string[]
  live?: string
  code: string
  year: string
  accent: string
}

export const projects: Project[] = [
  {
    title: 'DocTime',
    blurb: 'Doctor appointment booking',
    description:
      'Full-stack appointment platform with Firebase auth and role-based access for Admins, Doctors and Patients — find doctors by specialty, book slots, manage schedules.',
    stack: ['React', 'Firebase Auth', 'Axios', 'REST APIs'],
    live: 'https://doctor-app-ashen.vercel.app',
    code: 'https://github.com/shaniyadav99/doctor-app',
    year: '2025',
    accent: '#3b82f6',
  },
  {
    title: 'Employee Portal',
    blurb: 'HR management dashboard',
    description:
      'Authenticated portal for managing employee records — add, update, delete and browse staff with Firebase-backed auth and storage.',
    stack: ['React', 'Vite', 'Firebase', 'Auth'],
    live: 'https://employee-management-portal-hs6x.vercel.app/login',
    code: 'https://github.com/shaniyadav99/employee-management-portal',
    year: '2025',
    accent: '#10b981',
  },
  {
    title: 'QuickCart',
    blurb: 'E-commerce storefront',
    description:
      'A shopping experience with product browsing, cart and routing — built on React 19, Tailwind v4 and Firebase with toast-driven feedback.',
    stack: ['React 19', 'Tailwind', 'Firebase', 'React Router'],
    code: 'https://github.com/shaniyadav99/quick-cart',
    year: '2025',
    accent: '#f59e0b',
  },
  {
    title: 'LeetCode Journal',
    blurb: 'Problem-solving practice',
    description:
      'A running log of solved LeetCode problems in C++, synced automatically — the habit behind my problem-solving fundamentals.',
    stack: ['C++', 'DSA', 'Algorithms'],
    code: 'https://github.com/shaniyadav99/Shani-s-Leetcode',
    year: '2023',
    accent: '#a855f7',
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'C++'] },
  { group: 'Frameworks', items: ['React', 'Next.js', 'Redux', 'React Router', 'Tailwind CSS'] },
  { group: 'Platform', items: ['Firebase', 'REST APIs', 'Axios', 'Vite', 'Git / GitHub'] },
  { group: 'Practice', items: ['Trading UIs', 'SEO', 'Performance', 'Responsive design', 'Components'] },
]

export const marquee = [
  'React', 'Next.js', 'Redux', 'JavaScript', 'Futures', 'Options', 'Spot',
  'SEO', 'Performance', 'Firebase', 'Tailwind', 'Git',
]

export const rotatingWords = [
  'trading interfaces',
  'Futures & Options UIs',
  'SEO-optimised pages',
  'reusable components',
  'fast, responsive UIs',
]

export const stats = [
  { value: 3, suffix: '', label: 'Markets shipped', hint: 'Futures · Options · Spot' },
  { value: 30, suffix: '+', label: 'Public repos', hint: 'on GitHub' },
  { value: 1, suffix: '+', label: 'Year at CoinSwitch', hint: 'since Jun 2025' },
  { value: 100, suffix: '%', label: 'Responsive', hint: 'every screen, every device' },
]
