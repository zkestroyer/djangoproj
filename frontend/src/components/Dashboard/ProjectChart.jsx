import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ProjectChart.css';

const ProjectChart = ({ data }) => {
  return (
      <div className="chart-wrapper" style={{ height: '100%', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
            barSize={45}
          >
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary-hover)" stopOpacity={1} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" opacity={0.3} />
            <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontWeight: 500, fontSize: 13 }} axisLine={false} tickLine={false} dy={10} />
            <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 13 }} axisLine={false} tickLine={false} dx={-10} />
            <Tooltip 
              cursor={{ fill: 'var(--hover-bg)' }}
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-12)', boxShadow: 'var(--shadow-lg)' }}
              itemStyle={{ color: 'var(--text-primary)', fontWeight: 600 }}
            />
            <Bar dataKey="count" fill="url(#barGradient)" radius={[6, 6, 6, 6]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
  );
};

export default ProjectChart;
