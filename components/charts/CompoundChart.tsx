"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ChartProps {
  data: { year: number; corpus: number; invested: number }[];
}

export function CompoundChart({ data }: ChartProps) {
  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="w-full h-[350px] sm:h-[400px] bg-surface/50 rounded-2xl p-4 sm:p-6 border border-white/5 backdrop-blur-sm shadow-xl font-mono text-xs shadow-inner">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCorpus" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22C97B" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#22C97B" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F5B83D" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#F5B83D" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis 
             dataKey="year" 
             stroke="#7D8590" 
             tickFormatter={(value) => `Yr ${value}`} 
             tickMargin={10} 
             axisLine={false} 
             tickLine={false} 
          />
          <YAxis 
             stroke="#7D8590"
             tickFormatter={formatCurrency}
             tickMargin={10}
             axisLine={false}
             tickLine={false}
             width={80}
          />
          <Tooltip 
             contentStyle={{ backgroundColor: '#1E2530', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
             itemStyle={{ color: '#E6EDF3', fontWeight: 'bold' }}
             formatter={(value: number) => [formatCurrency(value), '']}
             labelFormatter={(label) => `Year ${label}`}
             labelStyle={{ color: '#F5B83D', marginBottom: '4px' }}
          />
          <Area 
             type="monotone" 
             dataKey="invested" 
             stroke="#F5B83D" 
             name="Total Invested"
             fillOpacity={1} 
             fill="url(#colorInvested)" 
             strokeWidth={3}
          />
          <Area 
             type="monotone" 
             dataKey="corpus" 
             stroke="#22C97B" 
             name="Wealth Gained"
             fillOpacity={1} 
             fill="url(#colorCorpus)" 
             strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
