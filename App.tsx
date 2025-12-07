import React, { useMemo, useState } from 'react';
import { 
  BarChart2, 
  Ticket, 
  CheckCircle, 
  AlertTriangle, 
  Percent,
  PieChart as PieIcon,
  Users,
  Clock,
  Sun,
  Moon,
  ChevronDown
} from 'lucide-react';

import { DASHBOARD_DATA } from './constants';
import { TransformedShiftData, DashboardData } from './types';
import SummaryCard from './components/SummaryCard';
import { 
  SLAComplianceChart, 
  SLAPieChart, 
  TicketsChart, 
  ResolutionTimeChart, 
  ShiftChart 
} from './components/DashboardCharts';
import LeaderTable from './components/LeaderTable';
import Rankings from './components/Rankings';

// Timeframe Options
const DEFAULT_TIMEFRAME = "10/3/2025 till 21/11/2025";
const TIMEFRAMES = [
  DEFAULT_TIMEFRAME,
  "January 2025", "February 2025", "March 2025", "April 2025",
  "May 2025", "June 2025", "July 2025", "August 2025",
  "September 2025", "October 2025", "November 2025"
];

// Helper function to generate mock projected data
const generateMockData = (baseData: DashboardData, seedStr: string): DashboardData => {
  // Simple Pseudo-random number generator based on seed string to keep data consistent for selected month
  let seed = seedStr.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  const randomize = (val: number, variance: number) => {
    const factor = 1 + (random() * variance * 2 - variance);
    return Math.max(0, val * factor);
  };

  const newTeamAnalysis = baseData.team_leader_analysis.map(leader => {
    const newTotal = Math.floor(randomize(leader.total_tickets, 0.3));
    const newDone = Math.floor(newTotal * (leader.done_tickets / leader.total_tickets || 0.95)); // approximate done rate
    
    // Vary compliance but keep reasonable
    let newCompliance = leader.sla_compliance_rate + (random() * 0.1 - 0.05);
    newCompliance = Math.min(1, Math.max(0.75, newCompliance)); 

    return {
      ...leader,
      total_tickets: newTotal,
      done_tickets: newDone,
      avg_resolution_time: randomize(leader.avg_resolution_time, 0.2),
      sla_compliance_rate: newCompliance
    };
  });

  // Recalculate summary
  const totalIssues = newTeamAnalysis.reduce((sum, item) => sum + item.total_tickets, 0);
  // Approximate compliant count based on individual rates
  const estimatedCompliant = newTeamAnalysis.reduce((sum, item) => sum + (item.total_tickets * item.sla_compliance_rate), 0);
  const slaCompliant = Math.floor(estimatedCompliant);
  const slaBreached = totalIssues - slaCompliant;

  const newShiftDist = baseData.shift_distribution.map(shift => ({
    ...shift,
    shift_tickets: Math.floor(randomize(shift.shift_tickets, 0.3))
  }));

  return {
    summary_dashboard: {
      total_issues: totalIssues,
      sla_compliant: slaCompliant,
      sla_breached: slaBreached,
      compliance_rate: (slaCompliant / totalIssues) * 100 || 0
    },
    team_leader_analysis: newTeamAnalysis,
    shift_distribution: newShiftDist
  };
};

const App: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState(DEFAULT_TIMEFRAME);

  // Format current date
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });

  const isProjected = selectedTimeframe !== DEFAULT_TIMEFRAME;
  const titleSuffix = isProjected ? " (Projected Data)" : "";

  // Compute Current Data
  const currentData: DashboardData = useMemo(() => {
    if (selectedTimeframe === DEFAULT_TIMEFRAME) {
      return DASHBOARD_DATA;
    }
    return generateMockData(DASHBOARD_DATA, selectedTimeframe);
  }, [selectedTimeframe]);

  const { summary_dashboard, team_leader_analysis, shift_distribution } = currentData;

  // Transform Shift Data for Recharts
  const transformedShiftData = useMemo<TransformedShiftData[]>(() => {
    const uniqueLeaders = Array.from(new Set(shift_distribution.map(s => s.Team_Leader)));
    return uniqueLeaders.map(leader => {
      const morningEntry = shift_distribution.find(s => s.Team_Leader === leader && s.Shift === 'Morning');
      const eveningEntry = shift_distribution.find(s => s.Team_Leader === leader && s.Shift === 'Evening');
      return {
        name: leader.split(' ')[0],
        Morning: morningEntry ? morningEntry.shift_tickets : 0,
        Evening: eveningEntry ? eveningEntry.shift_tickets : 0,
      };
    });
  }, [shift_distribution]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] to-[#0f172a] text-white">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
                <BarChart2 className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold flex items-center gap-2">
                  Team Performance Dashboard 
                  {isProjected && <span className="text-yellow-400 text-sm font-normal border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 rounded-full">Projected Data</span>}
                </h1>
                <p className="text-slate-400 text-sm">SLA & Ticket Analysis</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              {/* Dropdown Menu */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock className="h-4 w-4 text-slate-400" />
                </div>
                <select 
                  value={selectedTimeframe}
                  onChange={(e) => setSelectedTimeframe(e.target.value)}
                  className="appearance-none bg-slate-800 border border-slate-700 text-white py-2 pl-9 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer hover:bg-slate-700 transition-colors text-sm font-medium min-w-[240px]"
                >
                  {TIMEFRAMES.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <SummaryCard 
            title="Total" 
            value={summary_dashboard.total_issues.toLocaleString()} 
            subText="Total Issues" 
            icon={<Ticket size={24} />} 
            color="blue" 
          />
          <SummaryCard 
            title="Compliant" 
            value={summary_dashboard.sla_compliant.toLocaleString()} 
            subText="SLA Compliant" 
            icon={<CheckCircle size={24} />} 
            color="green" 
          />
          <SummaryCard 
            title="Breached" 
            value={summary_dashboard.sla_breached.toString()} 
            subText="SLA Breached" 
            icon={<AlertTriangle size={24} />} 
            color="red" 
          />
          <SummaryCard 
            title="Rate" 
            value={`${summary_dashboard.compliance_rate.toFixed(2)}%`} 
            subText="Compliance Rate" 
            icon={<Percent size={24} />} 
            color="purple" 
            progress={summary_dashboard.compliance_rate}
          />
        </section>

        {/* Charts Row 1 */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BarChart2 className="text-blue-400" size={20} />
              SLA Compliance by Team Leader {titleSuffix}
            </h3>
            <SLAComplianceChart data={team_leader_analysis} />
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <PieIcon className="text-green-400" size={20} />
              SLA Overview {titleSuffix}
            </h3>
            <SLAPieChart 
              compliant={summary_dashboard.sla_compliant} 
              breached={summary_dashboard.sla_breached} 
            />
          </div>
        </section>

        {/* Charts Row 2 */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users className="text-purple-400" size={20} />
              Tickets by Team Leader {titleSuffix}
            </h3>
            <TicketsChart data={team_leader_analysis} />
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="text-yellow-400" size={20} />
              Average Resolution Time (Days) {titleSuffix}
            </h3>
            <ResolutionTimeChart data={team_leader_analysis} />
          </div>
        </section>

        {/* Shift Distribution Chart */}
        <section className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700 mb-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sun className="text-orange-400" size={20} />
            <Moon className="text-indigo-400" size={20} />
            Shift Distribution by Team Leader {titleSuffix}
          </h3>
          <ShiftChart data={transformedShiftData} />
        </section>

        {/* Team Leader Table */}
        <LeaderTable data={team_leader_analysis} isProjected={isProjected} />

        {/* Rankings */}
        <Rankings data={team_leader_analysis} isProjected={isProjected} />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-slate-700 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>Dashboard Analytics © {new Date().getFullYear()} | Team Performance Metrics</p>
        </div>
      </footer>
    </div>
  );
};

export default App;