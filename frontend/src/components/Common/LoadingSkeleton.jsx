import React from 'react';
import './LoadingSkeleton.css';

const LoadingSkeleton = ({ variant = 'text', count = 1, className = '' }) => {
  const renderSkeleton = () => {
    switch (variant) {
      case 'card':
        return (
          <div className={`skeleton-card ${className}`}>
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line skeleton-short"></div>
          </div>
        );
      case 'table-row':
        return (
          <div className={`skeleton-table-row ${className}`}>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
          </div>
        );
      case 'avatar':
        return <div className={`skeleton-avatar ${className}`}></div>;
      case 'stat-card':
        return (
          <div className={`skeleton-stat-card ${className}`}>
            <div className="skeleton-avatar"></div>
            <div className="skeleton-stat-content">
              <div className="skeleton-line skeleton-title"></div>
              <div className="skeleton-line skeleton-short"></div>
            </div>
          </div>
        );
      case 'text':
      default:
        return <div className={`skeleton-line ${className}`}></div>;
    }
  };

  return (
    <div className="skeleton-wrapper">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-item">
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
