import React, { useState } from 'react';
import { MdDownload } from 'react-icons/md';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';
import ProjectChart from '../components/Dashboard/ProjectChart';
import TaskPieChart from '../components/Dashboard/TaskPieChart';
import './Reports.css';

const Reports = () => {
  const [reportType, setReportType] = useState('projects'); // 'projects' | 'tasks' | 'teams'

  const projectData = [
    { name: 'Alpha', count: 12 },
    { name: 'Beta', count: 19 },
    { name: 'Gamma', count: 8 },
  ];

  const taskData = [
    { name: 'Pending', value: 40 },
    { name: 'In Progress', value: 30 },
    { name: 'Completed', value: 58 },
  ];

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Analyze project and team performance</p>
        </div>
        <div className="header-actions">
          <Button variant="outline" icon={<MdDownload />}>Export PDF</Button>
          <Button variant="primary" icon={<MdDownload />}>Export CSV</Button>
        </div>
      </div>

      <div className="reports-toolbar glass">
        <div className="project-tabs" style={{ margin: 0, padding: 0, border: 'none' }}>
          <button className={`tab-btn ${reportType === 'projects' ? 'active' : ''}`} onClick={() => setReportType('projects')}>Project Report</button>
          <button className={`tab-btn ${reportType === 'tasks' ? 'active' : ''}`} onClick={() => setReportType('tasks')}>Task Report</button>
          <button className={`tab-btn ${reportType === 'teams' ? 'active' : ''}`} onClick={() => setReportType('teams')}>Team Performance</button>
        </div>
        
        <div className="date-picker-group">
          <input type="date" className="date-input" defaultValue="2023-01-01" />
          <span>to</span>
          <input type="date" className="date-input" defaultValue="2023-12-31" />
        </div>
      </div>

      <div className="reports-content">
        {reportType === 'projects' && (
          <div className="reports-grid">
            <Card title="Project Distribution" className="report-card">
              <div style={{ height: '300px' }}>
                <ProjectChart data={projectData} />
              </div>
            </Card>
            <Card title="Project Summary Data">
              <p>Data table goes here...</p>
            </Card>
          </div>
        )}

        {reportType === 'tasks' && (
          <div className="reports-grid">
            <Card title="Task Status Overview" className="report-card">
              <div style={{ height: '300px' }}>
                <TaskPieChart data={taskData} />
              </div>
            </Card>
            <Card title="Task Summary Data">
              <p>Data table goes here...</p>
            </Card>
          </div>
        )}

        {reportType === 'teams' && (
          <div className="reports-grid">
            <Card title="Team Performance Metrics" className="report-card">
              <div className="placeholder-view">
                <p>Team metrics chart goes here.</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
