import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  Calendar, 
  Activity, 
  AlertTriangle, 
  Thermometer,
  Volume2,
  Zap,
  Shield
} from 'lucide-react';
import { EquipmentData } from '../utils/storage';

interface EquipmentFormProps {
  onSubmit: (data: EquipmentData) => void;
  isLoading: boolean;
}

export default function EquipmentForm({ onSubmit, isLoading }: EquipmentFormProps) {
  const [formData, setFormData] = useState<EquipmentData>({
    id: 'EQ-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    name: 'Equipment Name',
    type: 'Motor',
    usageHours: 0,
    lastServiceDate: '',
    condition: 'Good',
    vibrationLevel: 'Low',
    faultLogs: 0,
    safetyRisk: 'Low',
    environment: 'Indoor',
    loadFactor: 50,
    temperature: 25
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Equipment name is required';
    }
    if (!formData.id.trim()) {
      newErrors.id = 'Equipment ID is required';
    }
    if (formData.usageHours < 0) {
      newErrors.usageHours = 'Usage hours must be positive';
    }
    if (!formData.lastServiceDate) {
      newErrors.lastServiceDate = 'Last service date is required';
    }
    if (formData.faultLogs < 0) {
      newErrors.faultLogs = 'Fault logs must be positive';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof EquipmentData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const equipmentTypes = ['Motor', 'Pump', 'Compressor', 'Generator', 'Conveyor', 'Turbine', 'Boiler'];
  const conditionOptions = ['Excellent', 'Good', 'Fair', 'Poor', 'Critical'];
  const vibrationLevels = ['Low', 'Medium', 'High', 'Critical'];
  const riskLevels = ['Low', 'Medium', 'High', 'Critical'];
  const environments = ['Indoor', 'Outdoor', 'Harsh', 'Clean Room'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-500/20 rounded-xl">
          <Settings className="w-6 h-6 text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">Equipment Assessment</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Equipment ID */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Equipment ID
            </label>
            <input
              type="text"
              value={formData.id}
              onChange={(e) => handleInputChange('id', e.target.value)}
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.id ? 'border-red-400' : 'border-white/20'
              } rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200`}
              placeholder="e.g., EQ-001"
            />
            {errors.id && <p className="text-red-400 text-sm mt-1">{errors.id}</p>}
          </motion.div>

          {/* Equipment Name */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Equipment Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.name ? 'border-red-400' : 'border-white/20'
              } rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200`}
              placeholder="e.g., Main Production Motor"
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </motion.div>

          {/* Equipment Type */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Equipment Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
            >
              {equipmentTypes.map(type => (
                <option key={type} value={type} className="bg-gray-800 text-white">
                  {type}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Usage Hours */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <Activity className="w-4 h-4 inline mr-2" />
              Usage Hours
            </label>
            <input
              type="number"
              value={formData.usageHours}
              onChange={(e) => handleInputChange('usageHours', parseInt(e.target.value) || 0)}
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.usageHours ? 'border-red-400' : 'border-white/20'
              } rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200`}
              placeholder="0"
              min="0"
            />
            {errors.usageHours && <p className="text-red-400 text-sm mt-1">{errors.usageHours}</p>}
          </motion.div>

          {/* Last Service Date */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Last Service Date
            </label>
            <input
              type="date"
              value={formData.lastServiceDate}
              onChange={(e) => handleInputChange('lastServiceDate', e.target.value)}
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.lastServiceDate ? 'border-red-400' : 'border-white/20'
              } rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200`}
            />
            {errors.lastServiceDate && <p className="text-red-400 text-sm mt-1">{errors.lastServiceDate}</p>}
          </motion.div>

          {/* Condition */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <Shield className="w-4 h-4 inline mr-2" />
              Condition
            </label>
            <select
              value={formData.condition}
              onChange={(e) => handleInputChange('condition', e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
            >
              {conditionOptions.map(condition => (
                <option key={condition} value={condition} className="bg-gray-800 text-white">
                  {condition}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Vibration Level */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <Volume2 className="w-4 h-4 inline mr-2" />
              Vibration Level
            </label>
            <select
              value={formData.vibrationLevel}
              onChange={(e) => handleInputChange('vibrationLevel', e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
            >
              {vibrationLevels.map(level => (
                <option key={level} value={level} className="bg-gray-800 text-white">
                  {level}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Fault Logs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <AlertTriangle className="w-4 h-4 inline mr-2" />
              Fault Logs Count
            </label>
            <input
              type="number"
              value={formData.faultLogs}
              onChange={(e) => handleInputChange('faultLogs', parseInt(e.target.value) || 0)}
              className={`w-full px-4 py-3 bg-white/10 border ${
                errors.faultLogs ? 'border-red-400' : 'border-white/20'
              } rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200`}
              placeholder="0"
              min="0"
            />
            {errors.faultLogs && <p className="text-red-400 text-sm mt-1">{errors.faultLogs}</p>}
          </motion.div>

          {/* Safety Risk */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Safety Risk Level
            </label>
            <select
              value={formData.safetyRisk}
              onChange={(e) => handleInputChange('safetyRisk', e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
            >
              {riskLevels.map(risk => (
                <option key={risk} value={risk} className="bg-gray-800 text-white">
                  {risk}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Environment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Environment
            </label>
            <select
              value={formData.environment}
              onChange={(e) => handleInputChange('environment', e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
            >
              {environments.map(env => (
                <option key={env} value={env} className="bg-gray-800 text-white">
                  {env}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Load Factor */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <Zap className="w-4 h-4 inline mr-2" />
              Load Factor (%)
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.loadFactor}
              onChange={(e) => handleInputChange('loadFactor', parseInt(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-gray-400 mt-1">
              <span>0%</span>
              <span className="text-blue-400 font-medium">{formData.loadFactor}%</span>
              <span>100%</span>
            </div>
          </motion.div>

          {/* Temperature */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
          >
            <label className="block text-sm font-medium text-gray-200 mb-2">
              <Thermometer className="w-4 h-4 inline mr-2" />
              Operating Temperature (°C)
            </label>
            <input
              type="number"
              value={formData.temperature}
              onChange={(e) => handleInputChange('temperature', parseInt(e.target.value) || 0)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
              placeholder="25"
            />
          </motion.div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-200 ${
            isLoading
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing Equipment...
            </div>
          ) : (
            'Analyze Equipment'
          )}
        </motion.button>
      </form>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </motion.div>
  );
}