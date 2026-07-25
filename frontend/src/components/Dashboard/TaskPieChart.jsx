import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './TaskPieChart.css';

const TaskPieChart = ({ data }) => {
  const COLORS = {
    pending: '#F59E0B',
    in_progress: '#3B82F6',
    testing: '#8B5CF6',
    completed: '#10B981',
    cancelled: '#EF4444'
  };

  const total = data.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="chart-container glass" style={{ borderRadius: '20px' }}>
      <h3 className="chart-title">Tasks Overview</h3>
      <div className="chart-wrapper pie-chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={100}
              paddingAngle={6}
              cornerRadius={8}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase().replace(' ', '_')] || '#CBD5E1'} style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.15))' }} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ background: 'var(--bg-secondary)', border: 'none', borderRadius: '12px', boxShadow: 'var(--shadow-lg)' }}
              itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
        <div className="pie-center-label">
          <span className="pie-total">{total}</span>
          <span className="pie-text">Tasks</span>
        </div>
      </div>
    </div>
  );
};

export default TaskPieChart;
