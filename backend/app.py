import os
from flask import send_from_directory
# Serve React/Vite frontend static files
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_frontend(path):
    dist_dir = os.path.join(os.path.dirname(__file__), '../dist')
    if path != "" and os.path.exists(os.path.join(dist_dir, path)):
        return send_from_directory(dist_dir, path)
    else:
        return send_from_directory(dist_dir, 'index.html')
import os
from datetime import datetime, timedelta
from flask import Flask, request, jsonify
from flask_cors import CORS
from dataclasses import dataclass
from typing import List, Dict, Any

app = Flask(__name__)
CORS(app)

@dataclass
class EquipmentData:
    equipment_type: str
    usage_hours: int
    last_service_date: str
    condition: str
    vibration_level: str
    fault_logs: int
    operating_environment: str = ""
    criticality_level: str = ""
    maintenance_history: str = ""
    temperature_range: str = ""
    load_factor: str = ""
    safety_risk: str = ""

@dataclass
class MaintenanceRule:
    id: str
    condition: callable
    action: Dict[str, Any]
    priority: int
    description: str

class ExpertSystem:
    def __init__(self):
        self.rules = self._initialize_rules()
        self.facts = {}
        self.fired_rules = []
        
    def _initialize_rules(self) -> List[MaintenanceRule]:
        """Initialize the rule base with maintenance scheduling rules"""
        return [
            # Rule 1: Critical - High usage with overdue service
            MaintenanceRule(
                id="R001",
                condition=lambda data: (
                    data.usage_hours > 1000 and
                    self._days_since_service(data.last_service_date) > 180
                ),
                action={
                    "schedule": "Critical",
                    "priority": "Critical",
                    "confidence_boost": 15,
                    "reasoning": (lambda data: "High usage hours (>1000) with service overdue (>6 months)"),
                    "recommendations": ["Schedule immediate comprehensive inspection", "Check for wear indicators"]
                },
                priority=1,
                description="High usage with overdue maintenance"
            ),
            
            # Rule 2: Critical - High vibration levels
            MaintenanceRule(
                id="R002",
                condition=lambda data: data.vibration_level.lower() == "high",
                action={
                    "schedule": "Critical",
                    "priority": "Critical",
                    "confidence_boost": 20,
                    "reasoning": (lambda data: "High vibration levels detected - potential bearing or alignment issues"),
                    "recommendations": ["Perform immediate vibration analysis", "Inspect bearings and alignment"]
                },
                priority=1,
                description="High vibration detection rule"
            ),
            
            # Rule 3: Critical - Multiple faults with high criticality
            MaintenanceRule(
                id="R003",
                condition=lambda data: (
                    data.fault_logs > 5 and
                    data.criticality_level.lower() == "critical"
                ),
                action={
                    "schedule": "Critical",
                    "priority": "Critical",
                    "confidence_boost": 18,
                    "reasoning": (lambda data: f"Critical equipment with {data.fault_logs} recorded faults"),
                    "recommendations": ["Immediate fault analysis required", "Consider equipment replacement evaluation"]
                },
                priority=1,
                description="Critical equipment with multiple faults"
            ),
            
            # Rule 4: Critical - Poor condition equipment
            MaintenanceRule(
                id="R004",
                condition=lambda data: data.condition.lower() in ["poor", "critical"],
                action={
                    "schedule": "Critical",
                    "priority": "Critical",
                    "confidence_boost": 17,
                    "reasoning": (lambda data: f"Equipment condition reported as {data.condition.lower()}"),
                    "recommendations": ["Immediate inspection required", "Prepare replacement parts inventory"]
                },
                priority=1,
                description="Poor/Critical condition equipment"
            ),
            
            # Rule 5: Due Soon - Pump specific overdue maintenance
            MaintenanceRule(
                id="R005",
                condition=lambda data: (
                    data.equipment_type.lower() == "pump" and
                    self._days_since_service(data.last_service_date) > 365
                ),
                action={
                    "schedule": "Due Soon",
                    "priority": "High",
                    "confidence_boost": 12,
                    "reasoning": "Pump maintenance overdue (>12 months)",
                    "recommendations": ["Schedule pump service", "Check impeller wear", "Inspect seals"]
                },
                priority=2,
                description="Pump annual maintenance rule"
            ),
            
            # Rule 6: Due Soon - Multiple fault logs
            MaintenanceRule(
                id="R006",
                condition=lambda data: data.fault_logs > 3,
                action={
                    "schedule": "Due Soon",
                    "priority": "High",
                    "confidence_boost": 10,
                    "reasoning": (lambda data: f"Multiple fault occurrences ({data.fault_logs}) indicate recurring issues"),
                    "recommendations": ["Investigate root cause of recurring faults", "Review maintenance procedures"]
                },
                priority=2,
                description="Multiple faults detection"
            ),
            
            # Rule 7: Due Soon - Harsh environment factor
            MaintenanceRule(
                id="R007",
                condition=lambda data: (
                    data.operating_environment.lower() == "harsh" and
                    self._days_since_service(data.last_service_date) > 120
                ),
                action={
                    "schedule": "Due Soon",
                    "priority": "High",
                    "confidence_boost": 12,
                    "reasoning": "Harsh operating environment increases maintenance requirements",
                    "recommendations": ["Enhanced protection measures needed", "Accelerated maintenance schedule"]
                },
                priority=2,
                description="Harsh environment rule"
            ),
            
            # Rule 8: Due Soon - High temperature with moderate usage
            MaintenanceRule(
                id="R008",
                condition=lambda data: (
                    data.temperature_range.lower() in ["high", "extreme"] and
                    data.usage_hours > 500
                ),
                action={
                    "schedule": "Due Soon",
                    "priority": "High",
                    "confidence_boost": 11,
                    "reasoning": "High temperature operation with significant usage hours",
                    "recommendations": ["Check thermal protection systems", "Inspect heat-affected components"]
                },
                priority=2,
                description="High temperature operation rule"
            ),
            
            # Rule 9: Scheduled - Moderate usage with fair condition
            MaintenanceRule(
                id="R009",
                condition=lambda data: (
                    data.usage_hours > 300 and
                    data.usage_hours <= 800 and
                    data.condition.lower() == "fair"
                ),
                action={
                    "schedule": "Scheduled",
                    "priority": "Medium",
                    "confidence_boost": 8,
                    "reasoning": "Moderate usage equipment in fair condition requires routine maintenance",
                    "recommendations": ["Schedule routine maintenance", "Monitor performance trends"]
                },
                priority=3,
                description="Routine maintenance for moderate usage"
            ),
            
            # Rule 10: Scheduled - Heavy load factor
            MaintenanceRule(
                id="R010",
                condition=lambda data: str(data.load_factor).lower() == "heavy",
                action={
                    "schedule": "Scheduled",
                    "priority": "Medium",
                    "confidence_boost": 9,
                    "reasoning": "Heavy load factor increases wear and maintenance needs",
                    "recommendations": ["Monitor load-bearing components", "Consider load reduction strategies"]
                },
                priority=3,
                description="Heavy load factor rule"
            ),
            
            # Rule 11: Good - Excellent condition with low usage
            MaintenanceRule(
                id="R011",
                condition=lambda data: (
                    data.condition.lower() == "excellent" and
                    data.usage_hours < 500 and
                    data.fault_logs <= 1
                ),
                action={
                    "schedule": "Good",
                    "priority": "Low",
                    "confidence_boost": 10,
                    "reasoning": "Equipment in excellent condition with low usage hours",
                    "recommendations": ["Continue regular monitoring schedule", "Maintain current maintenance intervals"]
                },
                priority=4,
                description="Excellent condition with low usage"
            ),
            
            # Rule 12: Good - New equipment with good maintenance history
            MaintenanceRule(
                id="R012",
                condition=lambda data: (
                    data.maintenance_history.lower() == "regular" and
                    data.condition.lower() in ["good", "excellent"] and
                    self._days_since_service(data.last_service_date) < 90
                ),
                action={
                    "schedule": "Good",
                    "priority": "Low",
                    "confidence_boost": 8,
                    "reasoning": "Regular maintenance history with recent service and good condition",
                    "recommendations": ["Maintain current schedule", "Continue performance monitoring"]
                },
                priority=4,
                description="Well-maintained equipment rule"
            )
        ]
    
    def _days_since_service(self, last_service_date: str) -> int:
        """Calculate days since last service"""
        try:
            service_date = datetime.strptime(last_service_date, "%Y-%m-%d")
            return (datetime.now() - service_date).days
        except:
            return 365  # Default to 1 year if parsing fails
    
    def forward_chain(self, equipment_data: EquipmentData) -> Dict[str, Any]:
        """Apply forward chaining to determine maintenance recommendation"""
        self.facts = {}
        self.fired_rules = []
        
        # Initialize default values
        schedule = "Scheduled"
        priority = "Medium"
        confidence = 60
        reasoning = []
        recommendations = []
        
        # Apply rules in priority order
        for rule in sorted(self.rules, key=lambda r: r.priority):
            try:
                if rule.condition(equipment_data):
                    self.fired_rules.append(rule.id)
                    action = rule.action
                    
                    # Update schedule and priority if higher priority
                    if rule.priority <= self._get_priority_value(priority):
                        schedule = action.get("schedule", schedule)
                        priority = action.get("priority", priority)
                    
                    # Boost confidence
                    confidence = min(100, confidence + action.get("confidence_boost", 0))
                    
                    # Add reasoning
                    if "reasoning" in action:
                        r = action["reasoning"]
                        if callable(r):
                            reasoning.append(r(equipment_data))
                        else:
                            reasoning.append(r)
                    
                    # Add recommendations
                    if "recommendations" in action:
                        recommendations.extend(action["recommendations"])
                        
            except Exception as e:
                print(f"Error applying rule {rule.id}: {e}")
                continue
        
        # Remove duplicate recommendations
        recommendations = list(dict.fromkeys(recommendations))
        
        # Ensure we have some recommendations
        if not recommendations:
            recommendations = [
                "Continue standard maintenance schedule",
                "Monitor equipment performance indicators"
            ]
        
        # Calculate next check date
        days_ahead = self._get_days_ahead(schedule)
        next_check_date = datetime.now() + timedelta(days=days_ahead)
        
        # Estimate cost based on priority
        estimated_cost = self._estimate_cost(priority, schedule)
        
        # Determine risk level
        risk_level = self._determine_risk_level(schedule, priority)
        
        return {
            "schedule": schedule,
            "priority": priority,
            "confidence": min(100, max(50, confidence)),  # Ensure confidence is between 50-100
            "reasoning": reasoning,
            "recommendations": recommendations[:5],  # Limit to top 5 recommendations
            "estimatedCost": estimated_cost,
            "riskLevel": risk_level,
            "nextCheckDate": next_check_date.strftime("%Y-%m-%d"),
            "firedRules": self.fired_rules
        }
    
    def _get_priority_value(self, priority: str) -> int:
        """Convert priority string to numeric value for comparison"""
        priority_map = {
            "Critical": 1,
            "High": 2,
            "Medium": 3,
            "Low": 4
        }
        return priority_map.get(priority, 3)
    
    def _get_days_ahead(self, schedule: str) -> int:
        """Get days ahead for next check based on schedule"""
        schedule_map = {
            "Critical": 7,
            "Due Soon": 30,
            "Scheduled": 90,
            "Good": 180
        }
        return schedule_map.get(schedule, 90)
    
    def _estimate_cost(self, priority: str, schedule: str) -> str:
        """Estimate maintenance cost based on priority and schedule"""
        cost_map = {
            "Critical": "$2,500 - $5,000",
            "High": "$1,500 - $3,000",
            "Medium": "$800 - $1,500",
            "Low": "$300 - $800"
        }
        return cost_map.get(priority, "$500 - $1,000")
    
    def _determine_risk_level(self, schedule: str, priority: str) -> str:
        """Determine risk level based on schedule and priority"""
        if schedule == "Critical" or priority == "Critical":
            return "High"
        elif schedule == "Due Soon" or priority == "High":
            return "Medium"
        else:
            return "Low"

# Initialize the expert system
expert_system = ExpertSystem()

@app.route('/api/analyze', methods=['POST'])
def analyze_equipment():
    """Analyze equipment and return maintenance recommendations"""
    try:
        data = request.get_json()
        
        # Create equipment data object
        equipment_data = EquipmentData(
            equipment_type=data.get('equipmentType', ''),
            usage_hours=int(data.get('usageHours', 0)),
            last_service_date=data.get('lastServiceDate', ''),
            condition=data.get('condition', ''),
            vibration_level=data.get('vibrationLevel', ''),
            fault_logs=int(data.get('faultLogs', 0)),
            operating_environment=data.get('operatingEnvironment', ''),
            criticality_level=data.get('criticalityLevel', ''),
            maintenance_history=data.get('maintenanceHistory', ''),
            temperature_range=data.get('temperatureRange', ''),
            load_factor=data.get('loadFactor', ''),
            safety_risk=data.get('safetyRisk', '')
        )
        
        # Apply expert system rules
        result = expert_system.forward_chain(equipment_data)
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({
            'error': 'Analysis failed',
            'message': str(e)
        }), 500

@app.route('/api/rules', methods=['GET'])
def get_rules():
    """Return information about the rule base"""
    rules_info = []
    for rule in expert_system.rules:
        rules_info.append({
            'id': rule.id,
            'description': rule.description,
            'priority': rule.priority
        })
    
    return jsonify({
        'totalRules': len(expert_system.rules),
        'rules': rules_info
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'system': 'Expert System for Maintenance Scheduling',
        'version': '1.0.0'
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)