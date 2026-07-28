import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './TaskPieChart.css';

const TaskPieChart = ({ data }) => {
  const COLORS = {
    pending: 'var(--warning)',
    in_progress: 'var(--primary)',
    testing: 'var(--secondary)',
    completed: 'var(--success)',
    cancelled: 'var(--danger)'
  };

  const total = data.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="chart-wrapper pie-chart-wrapper" style={{ height: '100%', position: 'relative' }}>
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
              <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase().replace(' ', '_')] || 'var(--text-muted)'} style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.15))' }} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-12)', boxShadow: 'var(--shadow-lg)' }}
            itemStyle={{ color: 'var(--text-primary)', fontWeight: 500 }}
          />
          <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', color: 'var(--text-secondary)' }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pie-center-label">
        <span className="pie-total text-stats">{total}</span>
        <span className="pie-text text-caption">Tasks</span>
      </div>
    </div>
  );
};

export default TaskPieChart;
