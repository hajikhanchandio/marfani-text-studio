import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { RouterProvider, useRouter } from './lib/router';
import { getToolBySlug } from './data/tools';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { SplashScreen } from './components/SplashScreen';
import { HomePage } from './pages/HomePage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { ToolPage } from './pages/ToolPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppRoutes() {
  const { pathname } = useRouter();

  let content: React.ReactNode;

  if (pathname === '/') {
    content = <HomePage />;
  } else if (pathname === '/tools') {
    content = <ToolsDirectoryPage />;
  } else if (pathname === '/about') {
    content = <AboutPage />;
  } else if (pathname.startsWith('/tools/')) {
    const slug = pathname.slice('/tools/'.length);
    const tool = getToolBySlug(slug);
    content = tool ? <ToolPage tool={tool} /> : <NotFoundPage />;
  } else {
    content = <NotFoundPage />;
  }

  return (
    <div className="relative flex min-h-screen flex-col text-slate-100">
      <AmbientBackdrop />
      <SplashScreen />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {content}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </MotionConfig>
  );
}
