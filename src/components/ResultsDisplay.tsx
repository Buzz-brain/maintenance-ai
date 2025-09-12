import React from 'react';
import { motion } from 'framer-motion';
import { 
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  CogIcon,
  ShieldExclamationIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  LightBulbIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { MaintenanceRecommendation } from '../utils/storage';

interface ResultsDisplayProps {
  results: MaintenanceRecommendation;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical':
        return {
          bg: 'from-red-500/20 to-red-600/10',
          border: 'border-red-400/30',
          text: 'text-red-300',
          icon: 'text-red-400'
        };
      case 'high':
        return {
          bg: 'from-amber-500/20 to-amber-600/10',
          border: 'border-amber-400/30',
          text: 'text-amber-300',
          icon: 'text-amber-400'
        };
      case 'medium':
        return {
          bg: 'from-blue-500/20 to-blue-600/10',
          border: 'border-blue-400/30',
          text: 'text-blue-300',
          icon: 'text-blue-400'
        };
      default:
        return {
          bg: 'from-emerald-500/20 to-emerald-600/10',
          border: 'border-emerald-400/30',
          text: 'text-emerald-300',
          icon: 'text-emerald-400'
        };
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical':
        return ExclamationTriangleIcon;
      case 'high':
        return ClockIcon;
      case 'medium':
        return CogIcon;
      default:
        return CheckCircleIcon;
    }
  };

  const colors = getPriorityColor(results.priority);
  const PriorityIcon = getPriorityIcon(results.priority);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 10,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Main Status Card */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        className={`p-8 rounded-2xl backdrop-blur-sm bg-gradient-to-b ${colors.bg} border ${colors.border}`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full bg-gradient-to-r ${colors.bg}`}>
              <PriorityIcon className={`h-8 w-8 ${colors.icon}`} />
            </div>
            <div>
              <h3 className={`text-2xl font-bold ${colors.text}`}>
                {results.schedule}
              </h3>
              <p className="text-white/70">Maintenance Schedule</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white mb-1">
              {results.confidence}%
            </div>
            <div className="text-sm text-white/60">Confidence</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl backdrop-blur-sm bg-white/5">
            <div className="flex items-center space-x-2 mb-2">
              <ShieldExclamationIcon className="h-5 w-5 text-white/70" />
              <span className="text-sm text-white/70">Risk Level</span>
            </div>
            <div className={`text-lg font-semibold ${colors.text}`}>
              {results.riskLevel}
            </div>
          </div>
          <div className="p-4 rounded-xl backdrop-blur-sm bg-white/5">
            <div className="flex items-center space-x-2 mb-2">
              <CurrencyDollarIcon className="h-5 w-5 text-white/70" />
              <span className="text-sm text-white/70">Est. Cost</span>
            </div>
            <div className="text-lg font-semibold text-white">
              {results.estimatedCost}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Confidence Meter */}
      <motion.div
        variants={itemVariants}
        className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
      >
        <div className="flex items-center space-x-3 mb-4">
          <ChartBarIcon className="h-6 w-6 text-blue-400" />
          <h4 className="text-lg font-semibold text-white">Analysis Confidence</h4>
        </div>
        <div className="relative">
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-r ${
                results.confidence >= 90 ? 'from-emerald-400 to-emerald-500' :
                results.confidence >= 70 ? 'from-blue-400 to-blue-500' :
                'from-amber-400 to-amber-500'
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${results.confidence}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between text-sm text-white/60 mt-2">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </motion.div>

      {/* Reasoning */}
      <motion.div
        variants={itemVariants}
        className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
      >
        <div className="flex items-center space-x-3 mb-4">
          <LightBulbIcon className="h-6 w-6 text-amber-400" />
          <h4 className="text-lg font-semibold text-white">Expert System Reasoning</h4>
        </div>
        <div className="space-y-3">
          {results.reasoning.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-start space-x-3 p-3 rounded-lg bg-white/5"
            >
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
              <p className="text-white/80 leading-relaxed">{reason}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        variants={itemVariants}
        className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
      >
        <div className="flex items-center space-x-3 mb-4">
          <CogIcon className="h-6 w-6 text-emerald-400" />
          <h4 className="text-lg font-semibold text-white">Recommended Actions</h4>
        </div>
        <div className="space-y-3">
          {results.recommendations.map((recommendation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + 0.1 * index }}
              className="flex items-start space-x-3 p-4 rounded-lg bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 border border-emerald-400/20"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-emerald-400 text-sm font-semibold">{index + 1}</span>
              </div>
              <p className="text-white/90 leading-relaxed">{recommendation}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Next Check Date */}
      <motion.div
        variants={itemVariants}
        className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <CalendarIcon className="h-6 w-6 text-blue-400" />
            <div>
              <h4 className="text-lg font-semibold text-white">Next Check Date</h4>
              <p className="text-white/70">Recommended follow-up date</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-blue-300">
              {new Date(results.nextCheckDate).toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </div>
            <div className="text-sm text-white/60">
              {Math.ceil((new Date(results.nextCheckDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days from now
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ResultsDisplay;