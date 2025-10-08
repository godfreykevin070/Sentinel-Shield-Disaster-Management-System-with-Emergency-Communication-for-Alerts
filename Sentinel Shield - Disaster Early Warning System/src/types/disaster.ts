export type DisasterType = 'FL' | 'WF' | 'EQ' | 'TC' | 'DR';

export type RiskLevel = 'Green' | 'Yellow' | 'Orange' | 'Red';

export interface DisasterEvent {
  id: string;
  eventId: string;
  eventType: DisasterType;
  title: string;
  description: string;
  country: string;
  location: {
    "geo_lat": string;
    "geo_long": string;
  };
  riskLevel: {
    alertLevel: RiskLevel;
    alertScore: string;
  };
  severity: {
    value: string;
    unit_value: {
      unit: string;
      value: string;
    };
  };
  populationAtRisk: {
    value: string;
    unit_value: {
      unit: string;
      value: string;
    };
  };
  timeStamp: Date;
  isCurrent: string;
  alertSent: string;
}

export interface RiskMetrics {
  totalActiveEvents: number;
  criticalEvents: number;
  highRiskEvents: number;
  affectedPopulation: number;
  // averageResponseTime: number;
  alertsSentToday: number;
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  isActive: boolean;
}