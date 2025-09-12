import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  CogIcon,
  CalendarIcon,
  WrenchScrewdriverIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';

interface HistoryEntry {
  id: string;
  equipmentType: string;
  equipmentId: string;
  equipmentName: string;
  analysisDate: string;
  schedule: string;
  priority: string;
  confidence: number;
  status: 'completed' | 'pending' | 'overdue';
  reasoning: string[];
  recommendations: string[];
  estimatedCost: string;
  riskLevel: string;
  nextCheckDate: string;
  equipmentData: {
    usageHours: number;
    lastServiceDate: string;
    condition: string;
    vibrationLevel: string;
    faultLogs: number;
    safetyRisk: string;
    environment: string;
    loadFactor: number;
    temperature: number;
  };
}

interface ViewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  entry: HistoryEntry | null;
}

const ViewDetailsModal: React.FC<ViewDetailsModalProps> = ({ isOpen, onClose, entry }) => {
  if (!entry) return null;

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

  const colors = getPriorityColor(entry.priority);
  const PriorityIcon = getPriorityIcon(entry.priority);

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 300
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  const contentVariants = {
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
        stiffness: 100
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-900/95 to-blue-900/95 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 flex flex-col xs:flex-row xs:items-center xs:justify-between gap-4 p-4 sm:p-6 border-b border-white/20 bg-gradient-to-r from-slate-900/90 to-blue-900/90 backdrop-blur-sm z-10">
              <div className="flex flex-row justify-between xs:flex-row xs:items-center gap-3 xs:gap-4">
                <div
                  className={`p-3 rounded-full bg-gradient-to-r ${colors.bg}`}
                >
                  <PriorityIcon className={`h-6 w-6 ${colors.icon}`} />
                </div>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200"
                >
                  <XMarkIcon className="h-6 w-6 text-white" />
                </motion.button>
              </div>

              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold text-white truncate max-w-[70vw]">
                  {entry.equipmentName}
                </h2>
                <p className="text-xs sm:text-base text-white/70 truncate max-w-[70vw]">
                  {entry.equipmentId} • {entry.equipmentType}
                </p>
              </div>
            </div>

            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              className="p-4 sm:p-6 space-y-6"
            >
              {/* Status Overview */}
              <motion.div
                variants={itemVariants}
                className={`p-4 sm:p-6 rounded-xl bg-gradient-to-b ${colors.bg} border ${colors.border}`}
              >
                <div className="grid grid-cols-2 xs:grid-cols-4 gap-3 sm:gap-4">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${colors.text}`}>
                      {entry.schedule}
                    </div>
                    <div className="text-white/60 text-sm">Schedule</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${colors.text}`}>
                      {entry.priority}
                    </div>
                    <div className="text-white/60 text-sm">Priority</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">
                      {entry.confidence}%
                    </div>
                    <div className="text-white/60 text-sm">Confidence</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${colors.text}`}>
                      {entry.riskLevel}
                    </div>
                    <div className="text-white/60 text-sm">Risk Level</div>
                  </div>
                </div>
              </motion.div>

              {/* Equipment Details */}
              <motion.div
                variants={itemVariants}
                className="p-4 sm:p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <WrenchScrewdriverIcon className="h-6 w-6 text-blue-400" />
                  <h3 className="text-lg font-semibold text-white">
                    Equipment Details
                  </h3>
                </div>
                <div className="grid grid-cols-2 xs:grid-cols-3 gap-3 sm:gap-4">
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Usage Hours</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.usageHours}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Last Service</div>
                    <div className="text-lg font-semibold text-white">
                      {new Date(
                        entry.equipmentData.lastServiceDate
                      ).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Condition</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.condition}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Vibration</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.vibrationLevel}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Fault Logs</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.faultLogs}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Environment</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.environment}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Load Factor</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.loadFactor}%
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Temperature</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.temperature}°C
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5">
                    <div className="text-sm text-white/60">Safety Risk</div>
                    <div className="text-lg font-semibold text-white">
                      {entry.equipmentData.safetyRisk}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Analysis Results */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Reasoning */}
                <motion.div
                  variants={itemVariants}
                  className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <LightBulbIcon className="h-6 w-6 text-amber-400" />
                    <h3 className="text-lg font-semibold text-white">
                      Expert Reasoning
                    </h3>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {entry.reasoning.map((reason, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg bg-white/5"
                      >
                        <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                        <p className="text-white/80 text-sm leading-relaxed">
                          {reason}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Recommendations */}
                <motion.div
                  variants={itemVariants}
                  className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <CogIcon className="h-6 w-6 text-emerald-400" />
                    <h3 className="text-lg font-semibold text-white">
                      Recommendations
                    </h3>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {entry.recommendations.map((recommendation, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + 0.1 * index }}
                        className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 border border-emerald-400/20"
                      >
                        <div className="w-6 h-6 rounded-full bg-emerald-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-emerald-400 text-xs font-semibold">
                            {index + 1}
                          </span>
                        </div>
                        <p className="text-white/90 text-sm leading-relaxed">
                          {recommendation}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Financial & Timeline Info */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6"
              >
                <div className="p-4 sm:p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20">
                  <div className="flex items-center space-x-3 mb-3">
                    <CurrencyDollarIcon className="h-6 w-6 text-green-400" />
                    <h4 className="font-semibold text-white">Estimated Cost</h4>
                  </div>
                  <div className="text-2xl font-bold text-green-300">
                    {entry.estimatedCost}
                  </div>
                </div>

                <div className="p-4 sm:p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20">
                  <div className="flex items-center space-x-3 mb-3">
                    <CalendarIcon className="h-6 w-6 text-blue-400" />
                    <h4 className="font-semibold text-white">Next Check</h4>
                  </div>
                  <div className="text-lg font-bold text-blue-300">
                    {new Date(entry.nextCheckDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  <div className="text-sm text-white/60 mt-1">
                    {Math.ceil(
                      (new Date(entry.nextCheckDate).getTime() -
                        new Date().getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}{" "}
                    days
                  </div>
                </div>

                <div className="p-4 sm:p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20">
                  <div className="flex items-center space-x-3 mb-3">
                    <ChartBarIcon className="h-6 w-6 text-purple-400" />
                    <h4 className="font-semibold text-white">Analysis Date</h4>
                  </div>
                  <div className="text-lg font-bold text-purple-300">
                    {new Date(entry.analysisDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Confidence Meter */}
              <motion.div
                variants={itemVariants}
                className="p-4 sm:p-6 rounded-xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20"
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <ChartBarIcon className="h-6 w-6 text-blue-400" />
                  <h4 className="text-lg font-semibold text-white">
                    Analysis Confidence
                  </h4>
                </div>
                <div className="relative">
                  <div className="w-full bg-white/20 rounded-full h-3 sm:h-4 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${
                        entry.confidence >= 90
                          ? "from-emerald-400 to-emerald-500"
                          : entry.confidence >= 70
                          ? "from-blue-400 to-blue-500"
                          : "from-amber-400 to-amber-500"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${entry.confidence}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm text-white/60 mt-2">
                    <span>0%</span>
                    <span className="font-semibold text-white">
                      {entry.confidence}%
                    </span>
                    <span>100%</span>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col xs:flex-row gap-3 sm:gap-4 pt-4"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full xs:w-auto flex-1 px-4 sm:px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold text-sm sm:text-base hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                >
                  Schedule Maintenance
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full xs:w-auto flex-1 px-4 sm:px-6 py-3 backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-semibold text-sm sm:text-base transition-all duration-200"
                >
                  Export Report
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ViewDetailsModal;