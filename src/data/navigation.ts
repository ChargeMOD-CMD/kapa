import type { NavigationItem } from '@/types';
import { courses } from './courses';

export const navigationItems: NavigationItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'Courses',
    path: '/courses',
    megaMenu: true,
    children: courses.map((c) => ({
      label: `${c.duration} — ${c.title}`,
      path: `/courses/${c.slug}`,
    })),
  },
  { label: 'Campus', path: '/campus' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Alumnis', path: '/alumnis' },
  { label: "Student's Works", path: '/student-works' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];
