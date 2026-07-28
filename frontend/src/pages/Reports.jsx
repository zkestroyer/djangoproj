import React, { useState, useEffect, useMemo } from 'react';
import { MdDownload } from 'react-icons/md';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';
import ProjectChart from '../components/Dashboard/ProjectChart';
import TaskPieChart from '../components/Dashboard/TaskPieChart';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import Table from '../components/Common/Table';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import { getTasks } from '../api/tasks';
import { getProjects } from '../api/projects';
import './Reports.css';

const Reports = () => {
  const [reportType, setReportType] = useState('projects'); // 'projects' | 'tasks' | 'teams'
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tRes, pRes] = await Promise.all([getTasks(), getProjects()]);
      setTasks(tRes.data.results || tRes.data);
      setProjects(pRes.data.results || pRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const projectData = useMemo(() => {
    const counts = {};
    tasks.forEach(t => {
      if (t.project) {
        counts[t.project] = (counts[t.project] || 0) + 1;
      }
    });
    return projects.map(p => ({
      name: p.name,
      count: counts[p.id] || 0
    }));
  }, [tasks, projects]);

  const taskData = useMemo(() => {
    const counts = { pending: 0, in_progress: 0, testing: 0, completed: 0 };
    tasks.forEach(t => {
      if (counts[t.status] !== undefined) counts[t.status]++;
    });
    return [
      { name: 'Pending', value: counts.pending },
      { name: 'In Progress', value: counts.in_progress },
      { name: 'Testing', value: counts.testing },
      { name: 'Completed', value: counts.completed }
    ].filter(i => i.value > 0);
  }, [tasks]);

  const projectColumns = [
    { label: 'Project Name', key: 'name' },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Progress', key: 'progress', render: (row) => `${row.progress || 0}%` },
    { label: 'Due Date', key: 'end_date' }
  ];

  const taskColumns = [
    { label: 'Task Title', key: 'title' },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Priority', key: 'priority', render: (row) => <PriorityBadge priority={row.priority} /> },
    { label: 'Due Date', key: 'due_date' }
  ];

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    if (reportType === 'projects') {
      csvContent += "ID,Name,Status,Progress,Due Date\n";
      projects.forEach(p => {
        csvContent += `${p.id},"${p.name}",${p.status},${p.progress || 0},${p.end_date}\n`;
      });
    } else if (reportType === 'tasks') {
      csvContent += "ID,Title,Status,Priority,Due Date\n";
      tasks.forEach(t => {
        csvContent += `${t.id},"${t.title}",${t.status},${t.priority},${t.due_date}\n`;
      });
    }
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${reportType}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Analyze project and team performance</p>
        </div>
        <div className="header-actions">
          <Button variant="outline" icon={<MdDownload />} onClick={handleExportPDF}>Export PDF</Button>
          <Button variant="primary" icon={<MdDownload />} onClick={handleExportCSV}>Export CSV</Button>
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
              <Table columns={projectColumns} data={projects} loading={loading} />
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
              <Table columns={taskColumns} data={tasks} loading={loading} />
            </Card>
          </div>
        )}

        {reportType === 'teams' && (
          <div className="reports-grid">
            <Card title="Team Performance Metrics" className="report-card">
              <div className="placeholder-view">
                <p>Team metrics will be available once team members log their hours and tasks.</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
