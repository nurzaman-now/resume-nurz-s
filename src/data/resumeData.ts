import portraitPhoto from '../assets/portrait.png';
import gmooc4dImg from '../assets/gmooc-4d.png';
import simBluImg from '../assets/sim-blu.png';
import manusiaImg from '../assets/manusia.png';
import roomstockStoreImg from '../assets/roomstock-store.png';
import diagnosaDbdImg from '../assets/diagnosa-dbd.png';
import iconMail from '../assets/icon-mail.svg';
import iconMobile from '../assets/icon-mobile.svg';
import iconLocation from '../assets/icon-location.svg';
import iconExternal from '../assets/icon-external.svg';

export interface PersonalInfoItem {
  id: string;
  icon: string;
  iconAlt: string;
  label: string;
  href?: string;
}

export interface SkillItem {
  id: string;
  label: string;
  lines: string[];
}

export interface CareerEducationItem {
  id: string;
  title: string;
  company?: string;
  employmentType?: string;
  period?: string;
  descriptions: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  placeholderLabel?: string;
  aspectRatio?: 'default' | '9:16';
  industry: string;
  role: string;
  technologies: string;
}

export const resumeData = {
  hero: {
    photo: portraitPhoto,
    name: 'Iman Nurjaman',
    badge: 'Full Stack Developer',
    intro:
      'Full Stack Developer with over 2 years of experience and a strong focus on back-end engineering and databases. Currently designing Hospital Management Information System (SIMRS) architectures using Laravel, Angular, PostgreSQL, and MongoDB, optimizing query performance from 500 ms to 50 ms, applying JWT, RBAC, automated testing, and code reviews, and winning 1st Place nationally at Innovation Hacks Indonesia 2023 (GDSC) with G-MOOC 4D.',
  },
  personalInfo: [
    {
      id: 'email',
      icon: iconMail,
      iconAlt: 'Email',
      label: 'nurzamannow69@gmail.com',
      href: 'mailto:nurzamannow69@gmail.com',
    },
    {
      id: 'whatsapp',
      icon: iconMobile,
      iconAlt: 'WhatsApp',
      label: '+62 857-2774-5610',
      href: 'https://wa.me/6285727745610',
    },
    {
      id: 'location',
      icon: iconLocation,
      iconAlt: 'Location',
      label: 'Bekasi, West Java',
    },
    {
      id: 'github',
      icon: iconExternal,
      iconAlt: 'GitHub',
      label: 'github.com/nurzaman-now',
      href: 'https://github.com/nurzaman-now',
    },
    {
      id: 'linkedin',
      icon: iconExternal,
      iconAlt: 'LinkedIn',
      label: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/iman-nurjaman-1a460b218/',
    },
  ] satisfies PersonalInfoItem[],
  skills: [
    {
      id: 'backend',
      label: 'Backend:',
      lines: ['Laravel, RESTful API, Golang, JWT, RBAC'],
    },
    {
      id: 'database',
      label: 'Database:',
      lines: ['PostgreSQL, MongoDB, Query Optimization & Indexing'],
    },
    {
      id: 'frontend',
      label: 'Frontend:',
      lines: ['Angular, JavaScript, TypeScript, React.js, Next.js'],
    },
    {
      id: 'mobile',
      label: 'Mobile:',
      lines: ['Dart / Flutter'],
    },
    {
      id: 'testing-tools',
      label: 'Testing & Tools:',
      lines: ['PHPUnit (Unit/Feature Test), Postman, Git, Nginx, VPS'],
    },
    {
      id: 'accessibility',
      label: 'Accessibility:',
      lines: ['Screen Reader Compatibility, Keyboard Navigation'],
    },
  ] satisfies SkillItem[],
  experience: [
    {
      id: 'transindo',
      title: 'Full Stack Web Developer',
      company: 'PT Transindo Data Perkasa',
      employmentType: 'Full time',
      period: '03/2024 - Present',
      descriptions: [
        'Designed and developed the SIMRS architecture with a Laravel RESTful API.',
        'Used PostgreSQL for transactional data and MongoDB for medical record data.',
        'Optimized queries via indexing, eager loading, and caching from 500 ms down to 50 ms.',
        'Implemented JWT authentication and middleware-level RBAC authorization, along with a Global Response Helper and centralized exception handling.',
        'Wrote Unit/Feature Tests and conducted regular code reviews.',
      ],
    },
    {
      id: 'motekar',
      title: 'Back-End Web Developer',
      company: 'CV. Motekar Cipta Teknologi',
      period: '09/2023 - 01/2024',
      descriptions: [
        'Built the Laravel backend and API for the G-MOOC 4D platform with average API response times under 300 ms.',
        'Integrated Face Recognition and Voice Recognition APIs.',
        'Supported accessibility features (screen reader, keyboard navigation) and learning gamification.',
        'Deployed the application on a VPS using Nginx.',
      ],
    },
    {
      id: 'kemdikbud',
      title: 'Full Stack Web Developer (MSIB Intern)',
      company: 'Directorate General of Higher Education (Kemdikbudristek)',
      employmentType: 'Internship',
      period: '02/2023 - 06/2023',
      descriptions: [
        'Developed the Integrated Lecturer Workload Information System (SISTER BKD).',
        'Built the Helpdesk feature including a ticketing system.',
      ],
    },
    {
      id: 'investree',
      title: 'Full Stack Web Developer (Intern)',
      company: 'Investree',
      employmentType: 'Internship',
      period: '07/2022 - 08/2022',
      descriptions: [
        'Developed fintech web application features using Laravel.',
        'Performed code reviews and debugging.',
      ],
    },
  ] satisfies CareerEducationItem[],
  projects: [
    {
      id: 'g-mooc-4d',
      name: 'G-MOOC 4D',
      description:
        'Inclusive gamified learning platform for visually impaired users with Face & Voice Recognition integration, 1st Place National Winner at Innovation Hacks Indonesia 2023 (GDSC).',
      image: gmooc4dImg,
      industry: 'EdTech & Accessibility',
      role: 'Back-End Web Developer',
      technologies: 'Laravel, Nginx, VPS, Face & Voice Recognition API',
    },
    {
      id: 'simrs-studi-kasus',
      name: 'SIMRS (Architecture Case Study)',
      description:
        'Dual-database architecture (PostgreSQL for transactional data and MongoDB for medical records) with query optimization via indexing, eager loading, and caching from 500 ms to 50 ms.',
      placeholderLabel: 'SIMRS Architecture (PostgreSQL + MongoDB)',
      industry: 'Healthcare (SIMRS)',
      role: 'Full Stack Web Developer',
      technologies:
        'Laravel, RESTful API, PostgreSQL, MongoDB, JWT, RBAC, PHPUnit',
    },
    {
      id: 'core-system-penjaminan-asuransi',
      name: 'Core System for Guarantee & Insurance',
      description:
        'Core system portal for operations, administration, and end-to-end submission integration for guarantee products (Bank Guarantee, Surety Bond, Custom Bond) and general insurance.',
      placeholderLabel: 'Core System Guarantee & Insurance',
      industry: 'Insurance & Guarantee',
      role: 'Full Stack Developer',
      technologies: 'Laravel, Next.js, MySQL, JWT',
    },
    {
      id: 'sister-bkd-helpdesk',
      name: 'SISTER BKD (Helpdesk)',
      description:
        'Helpdesk and ticketing system feature on the Integrated Lecturer Workload Information System (SISTER BKD) for the Ministry of Education, Culture, Research, and Technology.',
      placeholderLabel: 'SISTER BKD Helpdesk & Ticketing',
      industry: 'Government & Higher Education',
      role: 'Full Stack Web Developer (MSIB Intern)',
      technologies: 'Laravel, Blade, Pusher, jQuery',
    },
    {
      id: 'sim-blu',
      name: 'SIM BLU',
      description:
        'Web-based online training registration application for integrated participant registration and administration.',
      image: simBluImg,
      industry: 'Government & Education',
      role: 'Full Stack Developer',
      technologies: 'Laravel, MySQL, Blade',
    },
    {
      id: 'manusia',
      name: 'MANUSIA',
      description:
        'Web-based online learning application built with Laravel, focusing on Back-End service development.',
      image: manusiaImg,
      industry: 'EdTech',
      role: 'Back-End Developer',
      technologies: 'Laravel, RESTful API, MySQL',
    },
    {
      id: 'roomstock-store',
      name: 'ROOMSTOCK STORE',
      description:
        'Flutter-based mobile e-commerce application for footwear sales with end-to-end (Fullstack) feature development.',
      image: roomstockStoreImg,
      aspectRatio: '9:16',
      industry: 'E-Commerce / Retail',
      role: 'Full Stack Mobile Developer',
      technologies: 'Flutter, Dart, RESTful API',
    },
    {
      id: 'diagnosa-dbd',
      name: 'Dengue Fever Diagnosis (Diagnosa DBD)',
      description:
        'Mobile application built with Flutter to assist early screening and diagnosis of Dengue Fever (DBD).',
      image: diagnosaDbdImg,
      aspectRatio: '9:16',
      industry: 'Healthcare',
      role: 'Full Stack Mobile Developer',
      technologies: 'Flutter, Dart',
    },
  ] satisfies ProjectItem[],
  education: [
    {
      id: 'amikom-purwokerto',
      title: 'Amikom University Purwokerto',
      company: 'Bachelor of Computer Science (S.Kom), Informatics',
      period: '2020 - 2024',
      descriptions: ['GPA: 3.82'],
    },
  ] satisfies CareerEducationItem[],
  awards: [
    '1st Place National Winner — Innovation Hacks Indonesia (2023) | Google Developer Student Clubs (GDSC) with G-MOOC 4D',
  ],
  cta: {
    title: 'Download CV',
    subtitle: 'Choose your preferred language to download my full CV.',
    buttons: [
      {
        id: 'cv-id',
        label: 'Indonesian (PDF)',
        href: '/cv/Iman_Nurjaman_CV_ID.pdf',
        downloadName: 'Iman_Nurjaman_CV_ID.pdf',
        variant: 'primary' as const,
      },
      {
        id: 'cv-en',
        label: 'English (PDF)',
        href: '/cv/Iman_Nurjaman_CV_EN.pdf',
        downloadName: 'Iman_Nurjaman_CV_EN.pdf',
        variant: 'secondary' as const,
      },
    ],
  },
  gdprConsent:
    '© 2026 Iman Nurjaman — Full Stack Developer. Bekasi, West Java.',
};
