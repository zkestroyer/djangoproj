import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ProjectChart.css';

const ProjectChart = ({ data }) => {
  return (
    <div className="chart-container glass" style={{ borderRadius: '20px' }}>
      <h3 className="chart-title">Projects by Status</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
            barSize={45}
          >
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary-light)" stopOpacity={1} />
                <stop offset="100%" stopColor="var(--primary-dark)" stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
            <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontWeight: 500 }} axisLine={false} tickLine={false} dy={10} />
            <YAxis tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} dx={-10} />
            <Tooltip 
              cursor={{ fill: 'var(--bg-tertiary)', opacity: 0.4 }}
              contentStyle={{ background: 'var(--bg-secondary)', border: 'none', borderRadius: '12px', boxShadow: 'var(--shadow-lg)' }}
              itemStyle={{ color: 'var(--text-primary)', fontWeight: 600 }}
            />
            <Bar dataKey="count" fill="url(#barGradient)" radius={[8, 8, 8, 8]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProjectChart;
