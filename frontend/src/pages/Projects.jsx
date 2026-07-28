import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdGridView, MdViewList, MdFilterList } from 'react-icons/md';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';
import StatusBadge from '../components/Common/StatusBadge';
import Avatar from '../components/Common/Avatar';
import Table from '../components/Common/Table';
import SearchBar from '../components/Common/SearchBar';
import Pagination from '../components/Common/Pagination';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import Modal from '../components/Common/Modal';
import ProjectForm from '../components/Projects/ProjectForm';
import { getProjects, createProject } from '../api/projects';
import './Projects.css';

const Projects = () => {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await getProjects();
      const data = res.data.results || res.data;
      setProjects(data);
    } catch (err) {
      setError('Failed to fetch projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (data) => {
    try {
      // Backend expects start_date and end_date, so map it
      const payload = {
        name: data.name,
        description: data.description,
        status: data.status,
        priority: data.priority,
        start_date: data.startDate || null,
        end_date: data.endDate || null,
        budget: data.budget || null
      };
      await createProject(payload);
      setIsModalOpen(false);
      fetchProjects();
    } catch (err) {
      console.error('Failed to create project', err);
    }
  };

  const filtered = projects.filter(p => {
    if (!p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    return true;
  });

  const columns = [
    { label: 'Project Name', key: 'name', render: (row) => <strong>{row.name}</strong>, sortable: true },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Progress', key: 'progress', render: (row) => `${row.progress || 0}%` },
    { label: 'Due Date', key: 'end_date' }
  ];

  if (loading) {
    return (
      <div className="page-layout">
        <div className="projects-grid">
          {Array(6).fill().map((_, i) => <Card key={i}><LoadingSkeleton variant="card" /></Card>)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Manage and track your projects</p>
        </div>
        <Button variant="primary" icon={<MdAdd />} onClick={() => setIsModalOpen(true)}>New Project</Button>
      </div>

      <div className="toolbar glass">
        <SearchBar onSearch={setSearch} placeholder="Search projects..." />
        <div className="toolbar-actions">
          <select 
            className="filter-select" 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
          >
            <option value="all">All Statuses</option>
            <option value="planning">Planning</option>
            <option value="active">Active</option>
            <option value="on_hold">On Hold</option>
            <option value="completed">Completed</option>
          </select>
          <div className="view-toggle">
            <button className={`toggle-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}><MdGridView /></button>
            <button className={`toggle-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}><MdViewList /></button>
          </div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {!error && filtered.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
          <p>No projects found. Create your first project to get started!</p>
        </div>
      ) : view === 'grid' ? (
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
                  <span>{proj.progress || 0}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${proj.progress || 0}%` }}></div>
                </div>
              </div>
              <div className="project-footer">
                <div className="team-stack">
                  {/* Map over team members if backend provides them populated */}
                </div>
                <span className="project-date">{proj.end_date || 'No due date'}</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Table columns={columns} data={filtered} loading={false} />
      )}
      
      {!error && filtered.length > 0 && <Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />}
      
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Project" size="md">
        <ProjectForm 
          onSubmit={handleCreateProject} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
};

export default Projects;
