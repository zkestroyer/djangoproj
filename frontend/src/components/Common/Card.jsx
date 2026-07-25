import React from 'react';
import './Card.css';

const Card = ({ children, title, action, className = '', noPadding = false }) => {
  return (
    <div className={`card glass ${className}`}>
      {(title || action) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {action && <div className="card-action">{action}</div>}
        </div>
      )}
      <div className={`card-body ${noPadding ? 'no-padding' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default Card;
