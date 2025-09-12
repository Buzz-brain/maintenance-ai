import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CogIcon, 
  ClockIcon, 
  ShieldCheckIcon, 
  ChartBarIcon,
  ArrowRightIcon,
  WrenchScrewdriverIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

interface LandingPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'history') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 10,
        stiffness: 100
      }
    }
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: [0.42, 0, 0.58, 1] as [number, number, number, number]
    }
  };

  const features = [
    {
      icon: CogIcon,
      title: "Intelligent Analysis",
      description: "Advanced rule-based engine analyzes 12+ critical maintenance factors"
    },
    {
      icon: ClockIcon,
      title: "Smart Scheduling",
      description: "Optimizes maintenance timing based on usage patterns and equipment condition"
    },
    {
      icon: ShieldCheckIcon,
      title: "Risk Assessment",
      description: "Identifies critical safety risks and prevents equipment failures"
    },
    {
      icon: ChartBarIcon,
      title: "Performance Tracking",
      description: "Monitor equipment health and maintenance history with detailed analytics"
    }
  ];

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-950 via-blue-900 to-purple-950">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
  className="flex justify-between items-center px-4 py-4 sm:px-6 sm:py-6 backdrop-blur-sm bg-white/10 border-b border-white/20 relative"
      >
  <div className="flex items-center space-x-2">
          <WrenchScrewdriverIcon className="h-8 w-8 text-blue-400" />
          <span className="text-2xl font-bold text-white">MaintenanceAI</span>
        </div>
        {/* Desktop Nav */}
  <div className="hidden md:flex space-x-4 sm:space-x-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-white/80 hover:text-white transition-colors duration-200"
          >
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('history')}
            className="text-white/80 hover:text-white transition-colors duration-200"
          >
            History
          </button>
        </div>
        {/* Hamburger Icon for Mobile */}
        <button
          className="md:hidden flex items-center text-white focus:outline-none ml-2"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          aria-label="Open navigation menu"
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d={mobileNavOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Mobile Nav */}
        {mobileNavOpen && (
          <div className="absolute top-full right-2 mt-2 w-40 rounded-lg shadow-lg bg-white/90 backdrop-blur-md border border-white/20 flex flex-col z-[100] animate-fade-in">
            <button
              onClick={() => { setMobileNavOpen(false); onNavigate('dashboard'); }}
              className="px-4 py-3 text-left text-blue-700 hover:bg-blue-50 border-b border-white/10"
            >
              Dashboard
            </button>
            <button
              onClick={() => { setMobileNavOpen(false); onNavigate('history'); }}
              className="px-4 py-3 text-left text-blue-700 hover:bg-blue-50"
            >
              History
            </button>
          </div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 flex items-center justify-center px-3 py-10 sm:px-6 sm:py-16 md:py-20"
      >
        <div className="w-full max-w-6xl mx-auto text-center">
          {/* Floating Cog Icon - only show when mobile nav is closed */}
          {!mobileNavOpen && (
            <motion.div
              variants={itemVariants}
              className="mb-8"
            >
              <motion.div
                animate={floatingAnimation}
                className="inline-block p-6 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 mb-8 z-0"
                style={{ position: 'relative', zIndex: 0 }}
              >
                <CogIcon className="h-16 w-16 text-blue-400" />
              </motion.div>
            </motion.div>
          )}

          <motion.h1
            variants={itemVariants}
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight"
          >
            Smart Maintenance
            <span className="block sm:inline bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              {" "}Scheduling
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base xs:text-lg sm:text-xl md:text-2xl text-white/80 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Harness the power of AI-driven expert systems to optimize your equipment maintenance schedules, 
            reduce downtime, and prevent costly failures with intelligent predictive analysis.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center"
          >
            <motion.button
              onClick={() => onNavigate('dashboard')}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold text-lg flex items-center justify-center space-x-2 backdrop-blur-sm border border-white/20 hover:from-blue-400 hover:to-purple-500 transition-all duration-300"
            >
              <span>Get Started</span>
              <ArrowRightIcon className="h-5 w-5" />
            </motion.button>

            <motion.button
              onClick={() => onNavigate('history')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300"
            >
              View Examples
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-10 px-3 sm:py-16 sm:px-6"
      >
        <div className="w-full max-w-6xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Powered by Expert Intelligence
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Our advanced rule-based system processes multiple data points to deliver 
              precise maintenance recommendations with confidence scoring.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                className="p-8 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                <div className="p-4 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 w-fit mb-6">
                  <feature.icon className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Status Indicators */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-10 px-3 sm:py-16 sm:px-6"
      >
        <div className="w-full max-w-4xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Maintenance Status Categories
            </h2>
            <p className="text-xl text-white/70">
              Our system categorizes maintenance needs into clear, actionable priorities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-red-500/20 to-red-600/10 border border-red-400/30 text-center"
            >
              <ExclamationTriangleIcon className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-red-300 mb-2">Critical</h3>
              <p className="text-red-200/70 text-sm">Immediate attention required</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-amber-500/20 to-amber-600/10 border border-amber-400/30 text-center"
            >
              <ClockIcon className="h-12 w-12 text-amber-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-amber-300 mb-2">Due Soon</h3>
              <p className="text-amber-200/70 text-sm">Schedule within 30 days</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-blue-500/20 to-blue-600/10 border border-blue-400/30 text-center"
            >
              <CogIcon className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-blue-300 mb-2">Scheduled</h3>
              <p className="text-blue-200/70 text-sm">Routine maintenance planned</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-emerald-500/20 to-emerald-600/10 border border-emerald-400/30 text-center"
            >
              <CheckCircleIcon className="h-12 w-12 text-emerald-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-emerald-300 mb-2">Good</h3>
              <p className="text-emerald-200/70 text-sm">No immediate action needed</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="p-4 sm:p-6 text-center border-t border-white/20 backdrop-blur-sm bg-white/5"
      >
        <p className="text-xs sm:text-base text-white/60">
          © 2025 MaintenanceAI. Built with React, Framer Motion & Expert System Intelligence.
        </p>
      </motion.footer>
    </div>
  );
};

export default LandingPage;