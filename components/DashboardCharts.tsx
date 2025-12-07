import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { TeamLeaderAnalysis, TransformedShiftData } from '../types';
import { COLORS } from '../constants';

// --- SLA Compliance Chart ---
export const SLAComplianceChart: React.FC<{ data: TeamLeaderAnalysis[] }> = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.Team_Leader.split(' ')[0], // Short name
    fullName: item.Team_Leader,
    rate: parseFloat((item.sla_compliance_rate * 100).toFixed(1))
  }));

  const getBarColor = (rate: number) => {
    if (rate >= 98) return COLORS.green;
    if (rate >= 95) return COLORS.yellow;
    return COLORS.red;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-2 rounded shadow-lg text-sm">
          <p className="text-white font-semibold">{payload[0].payload.fullName}</p>
          <p className="text-slate-300">SLA: <span className="text-white">{payload[0].value}%</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
        <XAxis 
          dataKey="name" 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false} 
        />
        <YAxis 
          domain={[90, 102]} 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false}
          tickFormatter={(v) => `${v}%`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
        <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getBarColor(entry.rate)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

// --- SLA Overview Pie Chart ---
export const SLAPieChart: React.FC<{ compliant: number; breached: number }> = ({ compliant, breached }) => {
  const data = [
    { name: 'Compliant', value: compliant },
    { name: 'Breached', value: breached },
  ];
  const pieColors = [COLORS.green, COLORS.red];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={0}
          dataKey="value"
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
          itemStyle={{ color: '#cbd5e1' }}
        />
        <Legend 
          verticalAlign="bottom" 
          height={36} 
          iconType="circle"
          formatter={(value) => <span className="text-slate-300 ml-1">{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

// --- Tickets Volume Chart ---
export const TicketsChart: React.FC<{ data: TeamLeaderAnalysis[] }> = ({ data }) => {
  // Generate random colors from the palette for variety, mapped by index
  const palette = Object.values(COLORS).filter(c => c !== COLORS.slate400 && c !== COLORS.slate700);
  
  const chartData = data.map(item => ({
    name: item.Team_Leader.split(' ')[0],
    fullName: item.Team_Leader,
    value: item.total_tickets
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-2 rounded shadow-lg text-sm">
          <p className="text-white font-semibold">{payload[0].payload.fullName}</p>
          <p className="text-slate-300">Tickets: <span className="text-white">{payload[0].value}</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
        <XAxis 
          dataKey="name" 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false} 
        />
        <YAxis 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
             <Cell key={`cell-${index}`} fill={palette[index % palette.length]} />
            ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

// --- Resolution Time Line Chart ---
export const ResolutionTimeChart: React.FC<{ data: TeamLeaderAnalysis[] }> = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.Team_Leader.split(' ')[0],
    fullName: item.Team_Leader,
    value: parseFloat(item.avg_resolution_time.toFixed(2))
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-2 rounded shadow-lg text-sm">
          <p className="text-white font-semibold">{payload[0].payload.fullName}</p>
          <p className="text-slate-300">Avg Time: <span className="text-cyan-400">{payload[0].value} days</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
        <XAxis 
          dataKey="name" 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false} 
        />
        <YAxis 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke={COLORS.cyan} 
          strokeWidth={2}
          dot={{ fill: COLORS.cyan, r: 3, strokeWidth: 0 }}
          activeDot={{ r: 5, stroke: 'white', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// --- Shift Distribution Chart ---
export const ShiftChart: React.FC<{ data: TransformedShiftData[] }> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
        <XAxis 
          dataKey="name" 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false} 
        />
        <YAxis 
          tick={{ fill: COLORS.slate400, fontSize: 10 }} 
          axisLine={false} 
          tickLine={false}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
          cursor={{fill: 'rgba(255,255,255,0.05)'}}
        />
        <Legend 
          verticalAlign="top" 
          height={36} 
          formatter={(value) => <span className="text-slate-300 ml-1">{value}</span>}
        />
        <Bar dataKey="Morning" stackId="a" fill={COLORS.orange} radius={[0,0,0,0]} barSize={30} />
        <Bar dataKey="Evening" stackId="a" fill={COLORS.indigo} radius={[4, 4, 0, 0]} barSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
};
