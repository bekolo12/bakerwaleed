import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  subText: string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'red' | 'purple';
  progress?: number;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, subText, icon, color, progress }) => {
  const colorMap = {
    blue: {
      bg: 'bg-blue-500/20',
      text: 'text-blue-400',
      glow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]'
    },
    green: {
      bg: 'bg-green-500/20',
      text: 'text-green-400',
      glow: 'shadow-[0_0_20px_rgba(34,197,94,0.3)]'
    },
    red: {
      bg: 'bg-red-500/20',
      text: 'text-red-400',
      glow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]'
    },
    purple: {
      bg: 'bg-purple-500/20',
      text: 'text-purple-400',
      glow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]'
    }
  };

  const theme = colorMap[color];

  return (
    <div className={`bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700 ${theme.glow}`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`w-12 h-12 ${theme.bg} rounded-lg flex items-center justify-center`}>
          <div className={theme.text}>
            {icon}
          </div>
        </div>
        <span className={`text-xs ${theme.bg} ${theme.text} px-2 py-1 rounded-full uppercase font-bold tracking-wider`}>
          {title}
        </span>
      </div>
      <h3 className={`text-3xl font-bold mb-1 ${color === 'blue' ? 'text-white' : theme.text}`}>{value}</h3>
      <p className="text-slate-400 text-sm">{subText}</p>
      
      {progress !== undefined && (
        <div className="mt-3 bg-slate-700 rounded-full h-2 w-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" 
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
