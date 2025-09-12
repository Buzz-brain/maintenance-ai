import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeftIcon,
  CogIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  SparklesIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import EquipmentForm from './EquipmentForm';
import ResultsDisplay from './ResultsDisplay';
import { saveMaintenanceAnalysis, EquipmentData as StorageEquipmentData, MaintenanceRecommendation as StorageMaintenanceRecommendation } from '../utils/storage';

interface DashboardProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'history') => void;
}

export type { EquipmentData } from './EquipmentForm';
export type { MaintenanceRecommendation } from '../utils/storage';

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [results, setResults] = useState<StorageMaintenanceRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = async (data: StorageEquipmentData) => {
    setIsLoading(true);
    try {
      // Call the Python backend API
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          equipmentType: data.equipmentType,
          usageHours: data.usageHours,
          lastServiceDate: data.lastServiceDate,
          condition: data.condition,
          vibrationLevel: data.vibrationLevel,
          faultLogs: data.faultLogs,
          operatingEnvironment: data.environment,
          criticalityLevel: data.criticalityLevel,
          maintenanceHistory: data.maintenanceHistory,
          temperatureRange: data.temperatureRange,
          loadFactor: data.loadFactor,
          safetyRisk: data.safetyRisk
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
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-6 backdrop-blur-sm bg-white/10 border-b border-white/20"
      >
        <div className="flex items-center space-x-4">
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
          className="px-4 py-2 backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-200"
        >
          View History
        </button>
      </motion.header>

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Equipment Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <EquipmentForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </motion.div>

            {/* Results Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center p-12 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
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
                  <ResultsDisplay key="results" results={results} />
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center p-12 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20 border-dashed"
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
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;