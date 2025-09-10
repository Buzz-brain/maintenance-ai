# Maintenance Expert System Backend

A sophisticated rule-based expert system for intelligent maintenance scheduling built with Flask.

## Features

- **12+ Expert Rules**: Comprehensive rule-based engine with forward chaining
- **Multi-factor Analysis**: Considers usage hours, condition, vibration, faults, environment, and more
- **Confidence Scoring**: Provides confidence levels for recommendations
- **Priority-based Reasoning**: Intelligent priority handling with detailed explanations
- **RESTful API**: Clean REST endpoints for frontend integration

## Rule Categories

### Critical Priority Rules (Priority 1)
- **R001**: High usage hours (>1000) with overdue service (>6 months)
- **R002**: High vibration levels detected
- **R003**: Critical equipment with multiple faults (>5)
- **R004**: Equipment in poor/critical condition

### High Priority Rules (Priority 2)
- **R005**: Pump-specific maintenance overdue (>12 months)
- **R006**: Multiple fault occurrences (>3)
- **R007**: Harsh environment with overdue service
- **R008**: High temperature operation with significant usage

### Medium Priority Rules (Priority 3)
- **R009**: Moderate usage with fair condition
- **R010**: Heavy load factor operations

### Low Priority Rules (Priority 4)
- **R011**: Excellent condition with low usage
- **R012**: Regular maintenance history with recent service

## API Endpoints

### POST /api/analyze
Analyzes equipment data and returns maintenance recommendations.

**Request Body:**
```json
{
  "equipmentType": "Pump",
  "usageHours": 1200,
  "lastServiceDate": "2024-06-15",
  "condition": "Fair",
  "vibrationLevel": "High",
  "faultLogs": 5,
  "operatingEnvironment": "Harsh",
  "criticalityLevel": "High",
  "maintenanceHistory": "Regular",
  "temperatureRange": "High",
  "loadFactor": "Heavy",
  "safetyRisk": "Medium"
}
```

**Response:**
```json
{
  "schedule": "Critical",
  "priority": "Critical",
  "confidence": 95,
  "reasoning": [
    "High usage hours (>1000) with service overdue (>6 months)",
    "High vibration levels detected - potential bearing or alignment issues"
  ],
  "recommendations": [
    "Schedule immediate comprehensive inspection",
    "Perform immediate vibration analysis",
    "Inspect bearings and alignment"
  ],
  "estimatedCost": "$2,500 - $5,000",
  "riskLevel": "High",
  "nextCheckDate": "2025-01-23",
  "firedRules": ["R001", "R002", "R007"]
}
```

### GET /api/rules
Returns information about the rule base.

### GET /api/health
Health check endpoint.

## Installation

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the server:
   ```bash
   python app.py
   ```

The server will start on http://localhost:5000

## Expert System Architecture

The system uses **forward chaining** inference, starting with equipment data and applying rules to derive conclusions. Rules are processed in priority order, with higher priority rules taking precedence.

### Inference Process
1. **Fact Collection**: Gather equipment data
2. **Rule Matching**: Identify applicable rules based on conditions
3. **Forward Chaining**: Apply rules in priority order
4. **Confidence Calculation**: Aggregate confidence scores from fired rules
5. **Recommendation Generation**: Compile actionable maintenance recommendations

### Decision Factors
- Usage hours and service history
- Equipment condition and vibration levels
- Fault history and criticality
- Operating environment and temperature
- Load factors and safety considerations

This expert system provides intelligent, data-driven maintenance scheduling with clear reasoning and actionable recommendations.