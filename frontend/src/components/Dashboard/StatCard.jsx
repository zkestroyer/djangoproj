import React, { useEffect, useState } from 'react';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend, variant = 'blue' }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value?.toString().replace(/\D/g, '')) || 0;
    if (start === end) {
      setDisplayValue(value);
      return;
    }
    let timer = setInterval(() => {
      start += Math.ceil(end / 20);
      if (start >= end) {
        clearInterval(timer);
        setDisplayValue(value);
      } else {
        setDisplayValue(start);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [value]);

  const isPositive = trend?.startsWith('+');
  const isNegative = trend?.startsWith('-');

  return (
    <div className={`stat-card variant-${variant}`}>
      <div className="stat-card-header">
        <div className="stat-icon-wrapper">
          {Icon && <Icon className="stat-icon" />}
        </div>
        {trend && (
          <div className={`stat-trend ${isPositive ? 'positive' : isNegative ? 'negative' : ''}`}>
            {trend}
          </div>
        )}
      </div>
      <div className="stat-card-body">
        <h3 className="stat-value">{displayValue}</h3>
        <p className="stat-title">{title}</p>
      </div>
    </div>
  );
};

export default StatCard;
