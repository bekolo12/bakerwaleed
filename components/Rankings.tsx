import React from 'react';
import { TeamLeaderAnalysis } from '../types';
import { Trophy, Zap, Flame } from 'lucide-react';

interface RankingsProps {
  data: TeamLeaderAnalysis[];
  isProjected?: boolean;
}

const Rankings: React.FC<RankingsProps> = ({ data, isProjected = false }) => {
  const topPerformers = [...data]
    .sort((a, b) => b.sla_compliance_rate - a.sla_compliance_rate)
    .slice(0, 5);

  const fastestRes = [...data]
    .sort((a, b) => a.avg_resolution_time - b.avg_resolution_time)
    .slice(0, 5);

  const highestVol = [...data]
    .sort((a, b) => b.total_tickets - a.total_tickets)
    .slice(0, 5);

  const renderList = (items: TeamLeaderAnalysis[], type: 'sla' | 'time' | 'vol') => {
    return items.map((p, i) => {
      let icon = '🏅';
      if (i === 0) icon = type === 'time' ? '⚡' : type === 'vol' ? '🔥' : '🥇';
      if (i === 1 && type === 'sla') icon = '🥈';
      if (i === 2 && type === 'sla') icon = '🥉';

      let value = '';
      let valueClass = '';
      if (type === 'sla') {
        value = `${(p.sla_compliance_rate * 100).toFixed(1)}%`;
        valueClass = 'text-green-400';
      } else if (type === 'time') {
        value = `${p.avg_resolution_time.toFixed(2)} days`;
        valueClass = 'text-cyan-400';
      } else {
        value = `${p.total_tickets} tickets`;
        valueClass = 'text-purple-400';
      }

      return (
        <div key={p.Team_Leader} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors">
          <div className="flex items-center gap-2">
            <span className="text-lg w-6 text-center">{icon}</span>
            <span className="text-sm text-slate-200 truncate max-w-[120px] md:max-w-[150px]">{p.Team_Leader}</span>
          </div>
          <span className={`${valueClass} font-medium text-sm`}>{value}</span>
        </div>
      );
    });
  };

  const suffix = isProjected ? " (Projected)" : "";

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Top Performers */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Trophy className="text-yellow-400" size={20} />
          Top SLA Performers {suffix}
        </h3>
        <div className="space-y-3">
          {renderList(topPerformers, 'sla')}
        </div>
      </div>

      {/* Fastest Resolution */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Zap className="text-orange-400" size={20} />
          Fastest Resolution {suffix}
        </h3>
        <div className="space-y-3">
          {renderList(fastestRes, 'time')}
        </div>
      </div>

      {/* Highest Volume */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Flame className="text-red-400" size={20} />
          Highest Volume {suffix}
        </h3>
        <div className="space-y-3">
          {renderList(highestVol, 'vol')}
        </div>
      </div>
    </section>
  );
};

export default Rankings;