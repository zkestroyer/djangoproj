import React from 'react';
import { MdArrowUpward, MdArrowDownward } from 'react-icons/md';
import './Table.css';

const Table = ({ columns, data, loading, onSort, sortField, sortOrder }) => {
  return (
    <div className="table-wrapper glass">
      <table className="spm-table">
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th 
                key={idx} 
                className={col.sortable ? 'sortable' : ''}
                onClick={() => col.sortable && onSort && onSort(col.key)}
                style={{ width: col.width }}
              >
                <div className="th-content">
                  {col.label}
                  {col.sortable && sortField === col.key && (
                    <span className="sort-icon">
                      {sortOrder === 'asc' ? <MdArrowUpward /> : <MdArrowDownward />}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={`skeleton-${i}`}>
                {columns.map((_, j) => (
                  <td key={`cell-${j}`}>
                    <div className="skeleton-line" />
                  </td>
                ))}
              </tr>
            ))
          ) : data && data.length > 0 ? (
            data.map((row, i) => (
              <tr key={row.id || i}>
                {columns.map((col, j) => (
                  <td key={`${row.id || i}-${j}`}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="table-empty">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
