
export type RiskLevel = 'low' | 'medium' | 'high' | 'normal';

export interface LabResult {
  test_name: string;
  value: string;
  unit: string;
  reference_range: string;
  interpretation: string;
  risk_level: RiskLevel;
}

export interface LabReport {
  id: string;
  user_id: string;
  file_name: string;
  file_path: string;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
  ai_summary?: string;
  suggestions?: string[];
  created_at: string;
  results?: LabResult[];
  notes?: string;
  triggered_alerts?: string[];
}

export interface HealthAlert {
  id: string;
  test_name: string;
  operator: '>' | '<' | '==' | '!=';
  threshold: number;
  enabled: boolean;
}

export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url?: string;
  last_activity: string;
}

export interface AnalysisResponse {
  summary: string;
  results: LabResult[];
  suggestions: string[];
}
