import React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeftIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  CogIcon,
  CalendarIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';
import ViewDetailsModal from './ViewDetailsModal';
import { getMaintenanceHistory, getMaintenanceStats, HistoryEntry } from '../utils/storage';

interface HistoryProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'history') => void;
}

const History: React.FC<HistoryProps> = ({ onNavigate }) => {
  const [historyData, setHistoryData] = useState<HistoryEntry[]>([]);
  const [stats, setStats] = useState<any>({});
  const [selectedEntry, setSelectedEntry] = useState<HistoryEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadHistory = () => {
      const history = getMaintenanceHistory();
      const statistics = getMaintenanceStats();
      setHistoryData(history);
      setStats(statistics);
    };

    loadHistory();
  }, []);

  const handleViewDetails = (entry: HistoryEntry) => {
    setSelectedEntry(entry);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEntry(null);
  };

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-emerald-400';
      case 'pending':
        return 'text-amber-400';
      case 'overdue':
        return 'text-red-400';
      default:
        return 'text-white/70';
    }
  };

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
        type: "spring",
        damping: 10,
        stiffness: 100
      }
    }
  };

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
          <h1 className="text-2xl font-bold text-white">Maintenance History</h1>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="px-4 py-2 backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-200"
        >
          New Analysis
        </button>
      </motion.header>

      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          {/* Summary Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-4 gap-6 mb-8"
          >
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-red-500/20 to-red-600/10 border border-red-400/30"
            >
              <div className="flex items-center space-x-3">
                <ExclamationTriangleIcon className="h-8 w-8 text-red-400" />
                <div>
                  <div className="text-2xl font-bold text-red-300">{stats.critical || 0}</div>
                  <div className="text-red-200/70">Critical</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-amber-500/20 to-amber-600/10 border border-amber-400/30"
            >
              <div className="flex items-center space-x-3">
                <ClockIcon className="h-8 w-8 text-amber-400" />
                <div>
                  <div className="text-2xl font-bold text-amber-300">{stats.high || 0}</div>
                  <div className="text-amber-200/70">High Priority</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-blue-500/20 to-blue-600/10 border border-blue-400/30"
            >
              <div className="flex items-center space-x-3">
                <CogIcon className="h-8 w-8 text-blue-400" />
                <div>
                  <div className="text-2xl font-bold text-blue-300">{stats.medium || 0}</div>
                  <div className="text-blue-200/70">Medium Priority</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-emerald-500/20 to-emerald-600/10 border border-emerald-400/30"
            >
              <div className="flex items-center space-x-3">
                <CheckCircleIcon className="h-8 w-8 text-emerald-400" />
                <div>
                  <div className="text-2xl font-bold text-emerald-300">{stats.low || 0}</div>
                  <div className="text-emerald-200/70">Good Condition</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* History List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6"
            >
              <h2 className="text-xl font-semibold text-white mb-2">Recent Analysis History</h2>
              <p className="text-white/70">Track your equipment maintenance recommendations and completion status</p>
            </motion.div>

            {historyData.map((entry, index) => {
              const colors = getPriorityColor(entry.priority);
              const PriorityIcon = getPriorityIcon(entry.priority);
              
              return (
                <motion.div
                  key={entry.id}
                  variants={itemVariants}
                  whileHover={{ y: -2, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  className="p-6 rounded-2xl backdrop-blur-sm bg-gradient-to-b from-white/10 to-white/5 border border-white/20 hover:border-white/30 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${colors.bg} ${colors.border} border`}>
                        <PriorityIcon className={`h-6 w-6 ${colors.icon}`} />
                      </div>
                      <div>
                        <div className="flex items-center space-x-3 mb-1">
                          <h3 className="text-lg font-semibold text-white">{entry.equipmentName}</h3>
                          <span className="text-white/50">•</span>
                          <span className="text-white/70">{entry.equipmentId}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-white/60">
                          <div className="flex items-center space-x-1">
                            <CalendarIcon className="h-4 w-4" />
                            <span>{new Date(entry.analysisDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <WrenchScrewdriverIcon className="h-4 w-4" />
                            <span>{entry.schedule}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-white">{entry.confidence}%</div>
                        <div className="text-xs text-white/60">Confidence</div>
                      </div>
                      
                      <div className="text-center">
                        <div className={`text-sm font-medium capitalize ${getStatusColor(entry.status)}`}>
                          {entry.status}
                        </div>
                        <div className="text-xs text-white/60">Status</div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleViewDetails(entry)}
                        className="px-4 py-2 rounded-lg backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm transition-all duration-200"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>
                  
                  {/* Progress bar for confidence */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-white/70">Analysis Confidence</span>
                      <span className="text-sm font-medium text-white">{entry.confidence}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${
                          entry.confidence >= 90 ? 'from-emerald-400 to-emerald-500' :
                          entry.confidence >= 70 ? 'from-blue-400 to-blue-500' :
                          'from-amber-400 to-amber-500'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${entry.confidence}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* View Details Modal */}
        <ViewDetailsModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          entry={selectedEntry}
        />
      </div>
    </div>
  );
};

export default History;