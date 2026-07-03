import React from 'react';
import { Outlet } from 'react-router-dom';
import { CinematicHeader } from '@/components/navigation/CinematicHeader';
import { CinematicFooter } from '@/components/layout/CinematicFooter';

export const MainLayout: React.FC = () => (
  <>
    <CinematicHeader />
    <main>
      <Outlet />
    </main>
    <CinematicFooter />
  </>
);
