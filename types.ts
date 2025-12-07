export interface SummaryDashboard {
  total_issues: number;
  sla_compliant: number;
  sla_breached: number;
  compliance_rate: number;
}

export interface TeamLeaderAnalysis {
  Team_Leader: string;
  total_tickets: number;
  done_tickets: number;
  avg_resolution_time: number;
  sla_compliance_rate: number;
}

export interface ShiftDistribution {
  Team_Leader: string;
  Shift: string;
  shift_tickets: number;
}

export interface DashboardData {
  summary_dashboard: SummaryDashboard;
  team_leader_analysis: TeamLeaderAnalysis[];
  shift_distribution: ShiftDistribution[];
}

export interface TransformedShiftData {
  name: string;
  Morning: number;
  Evening: number;
}
