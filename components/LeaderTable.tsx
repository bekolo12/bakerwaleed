import React from 'react';
import { TeamLeaderAnalysis } from '../types';
import { Table } from 'lucide-react';

interface LeaderTableProps {
  data: TeamLeaderAnalysis[];
  isProjected?: boolean;
}

const LeaderTable: React.FC<LeaderTableProps> = ({ data, isProjected = false }) => {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700 mb-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Table className="text-cyan-400" size={20} />
        Team Leader Performance Details {isProjected && <span className="text-slate-400 text-sm font-normal">(Projected Data)</span>}
      </h3>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 px-4 text-slate-400 font-medium">Team Leader</th>
              <th className="text-center py-3 px-4 text-slate-400 font-medium">Total Tickets</th>
              <th className="text-center py-3 px-4 text-slate-400 font-medium">Done Tickets</th>
              <th className="text-center py-3 px-4 text-slate-400 font-medium">Avg Resolution (Days)</th>
              <th className="text-center py-3 px-4 text-slate-400 font-medium">SLA Compliance</th>
              <th className="text-center py-3 px-4 text-slate-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((leader, index) => {
              const compliance = leader.sla_compliance_rate * 100;
              const complianceDisplay = compliance.toFixed(1);
              let statusClass = "bg-red-500/20 text-red-400";
              let statusText = "Needs Attention";
              let barColor = "bg-red-500";

              if (compliance >= 98) {
                statusClass = "bg-green-500/20 text-green-400";
                statusText = "Excellent";
                barColor = "bg-green-500";
              } else if (compliance >= 95) {
                statusClass = "bg-yellow-500/20 text-yellow-400";
                statusText = "Good";
                barColor = "bg-yellow-500";
              }

              return (
                <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-200">{leader.Team_Leader}</td>
                  <td className="py-3 px-4 text-center text-slate-300">{leader.total_tickets}</td>
                  <td className="py-3 px-4 text-center text-green-400">{leader.done_tickets}</td>
                  <td className="py-3 px-4 text-center text-slate-300">{leader.avg_resolution_time.toFixed(2)}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 bg-slate-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${barColor}`} 
                          style={{ width: `${compliance}%` }}
                        ></div>
                      </div>
                      <span className="text-slate-300">{complianceDisplay}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs ${statusClass}`}>{statusText}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderTable;