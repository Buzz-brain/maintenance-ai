import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeftIcon,
  CogIcon,
  SparklesIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

import EquipmentForm from './EquipmentForm';
import ResultsDisplay from './ResultsDisplay';
import { saveMaintenanceAnalysis, EquipmentData, MaintenanceRecommendation } from '../utils/storage';

interface DashboardProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'history') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [results, setResults] = useState<MaintenanceRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const handleFormSubmit = async (data: EquipmentData) => {
    setIsLoading(true);
    try {
      // Call the Python backend API
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: data.id,
          name: data.name,
          type: data.type,
          usageHours: data.usageHours,
          lastServiceDate: data.lastServiceDate,
          condition: data.condition,
          vibrationLevel: data.vibrationLevel,
          faultLogs: data.faultLogs,
          safetyRisk: data.safetyRisk,
          environment: data.environment,
          loadFactor: data.loadFactor,
          temperature: data.temperature
        })
      });
      if (!response.ok) {
        throw new Error('Failed to get recommendation from backend');
      }
      const result = await response.json();
      setResults(result);
      saveMaintenanceAnalysis(data, result);
    } catch (error) {
      console.error('Error processing equipment data:', error);
    } finally {
      setIsLoading(false);
    }
  };
  // generateMockResults removed: now using backend for inference

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-950 via-blue-900 to-purple-950">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-6 backdrop-blur-sm bg-white/10 border-b border-white/20"
      >
        <div className="flex items-center space-x-4 w-full sm:w-auto">
          <motion.button
            onClick={() => onNavigate('landing')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200"
          >
            <ArrowLeftIcon className="h-6 w-6 text-white" />
          </motion.button>
          <h1 className="text-2xl font-bold text-white">Maintenance Dashboard</h1>
        </div>
        <button
          onClick={() => onNavigate('history')}
          className="w-full sm:w-auto px-4 py-2 backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-200"
        >
          View History
        </button>
      </motion.header>

      <main className="flex-1 w-full px-2 py-4 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Equipment Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="min-w-0"
          >
            <div className="h-full flex flex-col">
              <EquipmentForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="min-w-0"
          >
            <div className="h-full flex flex-col">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center p-6 xs:p-8 sm:p-10 md:p-12 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20 min-h-[320px]"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="mb-6"
                    >
                      <SparklesIcon className="h-16 w-16 text-blue-400" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-white mb-2">Processing Analysis...</h3>
                    <p className="text-white/70 text-center">
                      Our expert system is evaluating your equipment data using advanced rule-based reasoning.
                    </p>
                    <motion.div
                      className="mt-6 flex space-x-2"
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: {
                            staggerChildren: 0.3,
                            repeat: Infinity,
                            repeatDelay: 1
                          }
                        }
                      }}
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          variants={{
                            hidden: { scale: 0.8, opacity: 0.5 },
                            visible: { scale: 1, opacity: 1 }
                          }}
                          className="w-3 h-3 bg-blue-400 rounded-full"
                        />
                      ))}
                    </motion.div>
                  </motion.div>
                ) : results ? (
                  <div className="w-full">
                    <ResultsDisplay key="results" results={results} />
                  </div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center p-6 xs:p-8 sm:p-10 md:p-12 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20 border-dashed min-h-[320px]"
                  >
                    <CogIcon className="h-16 w-16 text-white/40 mb-6" />
                    <h3 className="text-xl font-semibold text-white mb-2">Ready for Analysis</h3>
                    <p className="text-white/70 text-center">
                      Fill out the equipment form to receive intelligent maintenance recommendations
                      powered by our expert system.
                    </p>
                    <div className="mt-6 flex items-center space-x-2 text-sm text-white/60">
                      <InformationCircleIcon className="h-5 w-5" />
                      <span>12+ rules • Forward chaining • Confidence scoring</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;