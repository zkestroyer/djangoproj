import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdGridView, MdViewList, MdFilterList } from 'react-icons/md';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';
import StatusBadge from '../components/Common/StatusBadge';
import Avatar from '../components/Common/Avatar';
import Table from '../components/Common/Table';
import SearchBar from '../components/Common/SearchBar';
import Pagination from '../components/Common/Pagination';
import './Projects.css';

const mockProjects = [
  { id: 1, name: 'Alpha Platform', description: 'Main application refactor', status: 'in_progress', progress: 65, team: [{f:'A', l:'S'}, {f:'B', l:'J'}], date: '2023-12-01' },
  { id: 2, name: 'Beta API', description: 'Backend microservices', status: 'completed', progress: 100, team: [{f:'C', l:'B'}], date: '2023-11-15' },
  { id: 3, name: 'Gamma Mobile', description: 'React Native app', status: 'pending', progress: 0, team: [{f:'D', l:'W'}, {f:'E', l:'R'}], date: '2024-01-10' },
];

const Projects = () => {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = mockProjects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const columns = [
    { label: 'Project Name', key: 'name', render: (row) => <strong>{row.name}</strong>, sortable: true },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Progress', key: 'progress', render: (row) => `${row.progress}%` },
    { label: 'Due Date', key: 'date' }
  ];

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Manage and track your projects</p>
        </div>
        <Button variant="primary" icon={<MdAdd />}>New Project</Button>
      </div>

      <div className="toolbar glass">
        <SearchBar onSearch={setSearch} placeholder="Search projects..." />
        <div className="toolbar-actions">
          <Button variant="outline" icon={<MdFilterList />}>Filter</Button>
          <div className="view-toggle">
            <button className={`toggle-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}><MdGridView /></button>
            <button className={`toggle-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}><MdViewList /></button>
          </div>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="projects-grid">
          {filtered.map(proj => (
            <Card key={proj.id} className="project-card" onClick={() => navigate(`/projects/${proj.id}`)}>
              <div className="project-card-header">
                <h3>{proj.name}</h3>
                <StatusBadge status={proj.status} />
              </div>
              <p className="project-desc">{proj.description}</p>
              <div className="project-progress">
                <div className="progress-text">
                  <span>Progress</span>
                  <span>{proj.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${proj.progress}%` }}></div>
                </div>
              </div>
              <div className="project-footer">
                <div className="team-stack">
                  {proj.team.map((m, i) => (
                    <Avatar key={i} firstName={m.f} lastName={m.l} size="sm" className="stacked-avatar" />
                  ))}
                </div>
                <span className="project-date">{proj.date}</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Table columns={columns} data={filtered} loading={false} />
      )}
      
      <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />
    </div>
  );
};

export default Projects;
