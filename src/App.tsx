import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import History from './components/History';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard' | 'history'>('landing');

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    type: "tween" as const,
    ease: [0.42, 0, 0.58, 1] as [number, number, number, number],
    duration: 0.5
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <motion.div
            key="landing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <LandingPage onNavigate={setCurrentPage} />
          </motion.div>
        )}
        {currentPage === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Dashboard onNavigate={setCurrentPage} />
          </motion.div>
        )}
        {currentPage === 'history' && (
          <motion.div
            key="history"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <History onNavigate={setCurrentPage} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;