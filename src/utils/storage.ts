export interface EquipmentData {
  id: string;
  name: string;
  type: string;
  usageHours: number;
  lastServiceDate: string;
  condition: string;
  vibrationLevel: string;
  faultLogs: number;
  safetyRisk: string;
  environment: string;
  loadFactor: number;
  temperature: number;
}

export interface MaintenanceRecommendation {
  schedule: string;
  priority: string;
  confidence: number;
  reasoning: string[];
  recommendations: string[];
  estimatedCost: string;
  riskLevel: string;
  nextCheckDate: string;
}

export interface HistoryEntry {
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
  equipmentData: EquipmentData;
}

const STORAGE_KEY = 'maintenance_history';

// Initialize with default data if localStorage is empty
const defaultHistoryData: HistoryEntry[] = [
  {
    id: '1',
    equipmentType: 'Pump',
    equipmentId: 'PMP-001',
    equipmentName: 'Main Water Pump',
    analysisDate: '2025-01-15',
    schedule: 'Critical',
    priority: 'Critical',
    confidence: 95,
    status: 'completed',
    reasoning: [
      'High usage hours (>1000) with service overdue (>6 months)',
      'High vibration levels detected - potential bearing or alignment issues'
    ],
    recommendations: [
      'Schedule immediate comprehensive inspection',
      'Perform immediate vibration analysis',
      'Inspect bearings and alignment',
      'Check for wear indicators'
    ],
    estimatedCost: '$2,500 - $5,000',
    riskLevel: 'High',
    nextCheckDate: '2025-01-22',
    equipmentData: {
      id: 'PMP-001',
      name: 'Main Water Pump',
      type: 'Pump',
      usageHours: 1200,
      lastServiceDate: '2024-06-15',
      condition: 'Fair',
      vibrationLevel: 'High',
      faultLogs: 5,
      safetyRisk: 'Medium',
      environment: 'Harsh',
      loadFactor: 85,
      temperature: 45
    }
  },
  {
    id: '2',
    equipmentType: 'Motor',
    equipmentId: 'MOT-005',
    equipmentName: 'Production Line Motor',
    analysisDate: '2025-01-14',
    schedule: 'Due Soon',
    priority: 'High',
    confidence: 85,
    status: 'pending',
    reasoning: [
      'Multiple fault occurrences (4) indicate recurring issues',
      'Harsh operating environment increases maintenance requirements'
    ],
    recommendations: [
      'Investigate root cause of recurring faults',
      'Implement enhanced protection measures',
      'Review maintenance procedures'
    ],
    estimatedCost: '$1,500 - $3,000',
    riskLevel: 'Medium',
    nextCheckDate: '2025-02-13',
    equipmentData: {
      id: 'MOT-005',
      name: 'Production Line Motor',
      type: 'Motor',
      usageHours: 800,
      lastServiceDate: '2024-08-20',
      condition: 'Good',
      vibrationLevel: 'Medium',
      faultLogs: 4,
      safetyRisk: 'Low',
      environment: 'Harsh',
      loadFactor: 70,
      temperature: 35
    }
  },
  {
    id: '3',
    equipmentType: 'Compressor',
    equipmentId: 'CMP-003',
    equipmentName: 'Air Compressor Unit',
    analysisDate: '2025-01-13',
    schedule: 'Scheduled',
    priority: 'Medium',
    confidence: 78,
    status: 'pending',
    reasoning: [
      'Moderate usage equipment in fair condition requires routine maintenance'
    ],
    recommendations: [
      'Schedule routine maintenance',
      'Monitor performance trends',
      'Check air filter condition'
    ],
    estimatedCost: '$800 - $1,500',
    riskLevel: 'Low',
    nextCheckDate: '2025-04-13',
    equipmentData: {
      id: 'CMP-003',
      name: 'Air Compressor Unit',
      type: 'Compressor',
      usageHours: 600,
      lastServiceDate: '2024-10-01',
      condition: 'Fair',
      vibrationLevel: 'Low',
      faultLogs: 2,
      safetyRisk: 'Low',
      environment: 'Indoor',
      loadFactor: 60,
      temperature: 30
    }
  },
  {
    id: '4',
    equipmentType: 'Generator',
    equipmentId: 'GEN-002',
    equipmentName: 'Backup Generator',
    analysisDate: '2025-01-12',
    schedule: 'Good',
    priority: 'Low',
    confidence: 82,
    status: 'completed',
    reasoning: [
      'Equipment in excellent condition with low usage hours',
      'Regular maintenance history with recent service and good condition'
    ],
    recommendations: [
      'Continue regular monitoring schedule',
      'Maintain current maintenance intervals'
    ],
    estimatedCost: '$300 - $800',
    riskLevel: 'Low',
    nextCheckDate: '2025-07-12',
    equipmentData: {
      id: 'GEN-002',
      name: 'Backup Generator',
      type: 'Generator',
      usageHours: 200,
      lastServiceDate: '2024-12-01',
      condition: 'Excellent',
      vibrationLevel: 'Low',
      faultLogs: 0,
      safetyRisk: 'Low',
      environment: 'Indoor',
      loadFactor: 30,
      temperature: 25
    }
  },
  {
    id: '5',
    equipmentType: 'Conveyor',
    equipmentId: 'CNV-007',
    equipmentName: 'Assembly Line Conveyor',
    analysisDate: '2025-01-10',
    schedule: 'Critical',
    priority: 'Critical',
    confidence: 92,
    status: 'overdue',
    reasoning: [
      'Critical equipment with 6 recorded faults',
      'Equipment condition reported as poor'
    ],
    recommendations: [
      'Immediate fault analysis required',
      'Consider equipment replacement evaluation',
      'Immediate inspection required',
      'Prepare replacement parts inventory'
    ],
    estimatedCost: '$2,500 - $5,000',
    riskLevel: 'High',
    nextCheckDate: '2025-01-17',
    equipmentData: {
      id: 'CNV-007',
      name: 'Assembly Line Conveyor',
      type: 'Conveyor',
      usageHours: 1500,
      lastServiceDate: '2024-05-10',
      condition: 'Poor',
      vibrationLevel: 'Medium',
      faultLogs: 6,
      safetyRisk: 'High',
      environment: 'Indoor',
      loadFactor: 90,
      temperature: 40
    }
  },
  {
    id: '6',
    equipmentType: 'Turbine',
    equipmentId: 'TUR-001',
    equipmentName: 'Steam Turbine',
    analysisDate: '2025-01-09',
    schedule: 'Due Soon',
    priority: 'High',
    confidence: 88,
    status: 'completed',
    reasoning: [
      'High temperature operation with significant usage hours',
      'Heavy load factor increases wear and maintenance needs'
    ],
    recommendations: [
      'Check thermal protection systems',
      'Inspect heat-affected components',
      'Monitor load-bearing components',
      'Consider load reduction strategies'
    ],
    estimatedCost: '$1,500 - $3,000',
    riskLevel: 'Medium',
    nextCheckDate: '2025-02-08',
    equipmentData: {
      id: 'TUR-001',
      name: 'Steam Turbine',
      type: 'Turbine',
      usageHours: 900,
      lastServiceDate: '2024-07-15',
      condition: 'Good',
      vibrationLevel: 'Medium',
      faultLogs: 2,
      safetyRisk: 'Medium',
      environment: 'Harsh',
      loadFactor: 95,
      temperature: 80
    }
  }
];

export const getMaintenanceHistory = (): HistoryEntry[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Initialize with default data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultHistoryData));
      return defaultHistoryData;
    }
  } catch (error) {
    console.error('Error loading maintenance history:', error);
    return defaultHistoryData;
  }
};

export const saveMaintenanceAnalysis = (
  equipmentData: EquipmentData,
  recommendation: MaintenanceRecommendation
): HistoryEntry => {
  const newEntry: HistoryEntry = {
    id: Date.now().toString(),
    equipmentType: equipmentData.type,
    equipmentId: equipmentData.id,
    equipmentName: equipmentData.name,
    analysisDate: new Date().toISOString().split('T')[0],
    schedule: recommendation.schedule,
    priority: recommendation.priority,
    confidence: recommendation.confidence,
    status: 'pending',
    reasoning: recommendation.reasoning,
    recommendations: recommendation.recommendations,
    estimatedCost: recommendation.estimatedCost,
    riskLevel: recommendation.riskLevel,
    nextCheckDate: recommendation.nextCheckDate,
    equipmentData
  };

  try {
    const currentHistory = getMaintenanceHistory();
    const updatedHistory = [newEntry, ...currentHistory];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    return newEntry;
  } catch (error) {
    console.error('Error saving maintenance analysis:', error);
    throw new Error('Failed to save analysis');
  }
};

export const updateMaintenanceStatus = (id: string, status: 'completed' | 'pending' | 'overdue'): void => {
  try {
    const currentHistory = getMaintenanceHistory();
    const updatedHistory = currentHistory.map(entry =>
      entry.id === id ? { ...entry, status } : entry
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error updating maintenance status:', error);
  }
};

export const deleteMaintenanceEntry = (id: string): void => {
  try {
    const currentHistory = getMaintenanceHistory();
    const updatedHistory = currentHistory.filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error deleting maintenance entry:', error);
  }
};

export const getMaintenanceStats = () => {
  const history = getMaintenanceHistory();
  
  const stats = {
    total: history.length,
    critical: history.filter(entry => entry.priority === 'Critical').length,
    high: history.filter(entry => entry.priority === 'High').length,
    medium: history.filter(entry => entry.priority === 'Medium').length,
    low: history.filter(entry => entry.priority === 'Low').length,
    completed: history.filter(entry => entry.status === 'completed').length,
    pending: history.filter(entry => entry.status === 'pending').length,
    overdue: history.filter(entry => entry.status === 'overdue').length
  };

  return stats;
};