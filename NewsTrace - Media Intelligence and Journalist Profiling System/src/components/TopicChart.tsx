import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TopicChartProps {
  data: Array<{
    topic: string;
    count: number;
    journalists: string[];
  }>;
}

const TopicChart: React.FC<TopicChartProps> = ({ data }) => {
  const chartData = data.slice(0, 10).map(item => ({
    topic: item.topic.length > 15 ? item.topic.substring(0, 15) + '...' : item.topic,
    count: item.count,
    fullTopic: item.topic,
    journalists: item.journalists
  }));

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-zinc-800 mb-4">Top Topics by Coverage</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="topic" 
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
              stroke="#64748b"
            />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip 
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white p-3 border border-slate-200 rounded-lg shadow-lg">
                      <p className="font-medium text-zinc-800">{data.fullTopic}</p>
                      <p className="text-sm text-slate-600">
                        {data.count} journalist{data.count !== 1 ? 's' : ''}
                      </p>
                      <div className="mt-2 max-h-20 overflow-y-auto">
                        <p className="text-xs text-slate-500 mb-1">Covered by:</p>
                        {data.journalists.slice(0, 3).map((journalist: string, index: number) => (
                          <p key={index} className="text-xs text-slate-600">{journalist}</p>
                        ))}
                        {data.journalists.length > 3 && (
                          <p className="text-xs text-slate-500">+{data.journalists.length - 3} more</p>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="count" 
              fill="#4f46e5"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TopicChart;