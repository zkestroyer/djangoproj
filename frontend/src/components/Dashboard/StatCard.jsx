import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend, variant = 'blue' }) => {
  const isPositive = trend && trend.includes('+');
  
  return (
    <div className={`stat-card premium-card variant-${variant}`}>
      <div className="stat-header">
        <div className="stat-icon-wrapper">
          {Icon && <Icon size={24} strokeWidth={2} />}
        </div>
        {trend && (
          <span className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {trend}
          </span>
        )}
      </div>
      <div className="stat-card-body">
        <h3 className="text-stats stat-value">{value}</h3>
        <p className="text-body stat-title">{title}</p>
      </div>
    </div>
  );
};

export default StatCard;
