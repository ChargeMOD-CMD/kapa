import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MainLayout } from '@/layouts/MainLayout';

// Lazy load all pages for route-level code splitting
const HomePage = lazy(() => import('@/pages/HomePage'));
const CoursesPage = lazy(() => import('@/pages/CoursesPage'));
const CourseDetailPage = lazy(() => import('@/pages/CourseDetailPage'));
const CampusPage = lazy(() => import('@/pages/CampusPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const StudentWorksPage = lazy(() => import('@/pages/StudentWorksPage'));
const AlumnisPage = lazy(() => import('@/pages/AlumnisPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));

// Loading fallback
const PageLoader: React.FC = () => (
  <div
    style={{
      height: '100svh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-cinema-black)',
    }}
  >
    <motion.div
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: '2rem',
        fontWeight: 900,
        letterSpacing: '0.3em',
        color: 'var(--color-cinema-silver)',
      }}
    >
      KAPA
    </motion.div>
  </div>
);

// 404
const NotFound: React.FC = () => (
  <div
    style={{
      height: '100svh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-cinema-black)',
      textAlign: 'center',
      gap: '2rem',
    }}
  >
    <div
      className="text-display-xl"
      style={{ color: 'rgba(var(--color-cinema-white-rgb),0.08)' }}
    >
      404
    </div>
    <div className="text-display-sm" style={{ color: 'var(--color-cinema-white)' }}>
      FRAME NOT FOUND.
    </div>
    <a
      href="/"
      className="btn-cinema"
      style={{ textDecoration: 'none' }}
    >
      <span>RETURN TO HOME</span>
    </a>
  </div>
);

export const AppRoutes: React.FC = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CourseDetailPage />} />
        <Route path="/campus" element={<CampusPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/student-works" element={<StudentWorksPage />} />
        <Route path="/alumnis" element={<AlumnisPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </Suspense>
);
