import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdViewList, MdViewKanban, MdCalendarMonth } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import KanbanBoard from '../components/Tasks/KanbanBoard';
import Table from '../components/Common/Table';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import Avatar from '../components/Common/Avatar';
import Modal from '../components/Common/Modal';
import TaskForm from '../components/Tasks/TaskForm';
import TaskCalendar from '../components/Tasks/TaskCalendar';
import { getTasks, createTask } from '../api/tasks';
import { getProjects } from '../api/projects';
import { getUsers } from '../api/users';
import './Tasks.css';

const Tasks = () => {
  const [view, setView] = useState('kanban'); // 'list' | 'kanban' | 'calendar'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksRes, projRes, usersRes] = await Promise.all([
        getTasks(),
        getProjects(),
        getUsers()
      ]);
      setTasks(tasksRes.data.results || tasksRes.data);
      setProjects(projRes.data.results || projRes.data);
      setUsers(usersRes.data.results || usersRes.data);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasksOnly = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data.results || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (data) => {
    try {
      const payload = {
        title: data.title,
        description: data.description,
        project: data.projectId,
        assigned_to: data.assigneeId || null,
        priority: data.priority,
        status: data.status,
        due_date: data.dueDate || null,
        estimated_hours: data.estimatedHours || null
      };
      await createTask(payload);
      toast.success('Task created successfully');
      setIsModalOpen(false);
      fetchTasksOnly(); // Refresh list
    } catch (err) {
      toast.error('Failed to create task');
      console.error('Failed to create task', err);
    }
  };

  const columns = [
    { label: 'ID', key: 'id', render: (row) => <span className="task-id-cell">#{row.id}</span> },
    { label: 'Title', key: 'title', render: (row) => <strong style={{cursor:'pointer'}} onClick={() => navigate(`/tasks/${row.id}`)}>{row.title}</strong> },
    { label: 'Project', key: 'project_name', render: (row) => { const p = projects.find(pr => pr.id === row.project); return p ? p.name : 'N/A'; } },
    { label: 'Assignee', key: 'assigned_to', render: (row) => row.assigned_to ? <Avatar firstName={row.assigned_to.first_name} lastName={row.assigned_to.last_name} size="sm" /> : <span className="unassigned">Unassigned</span> },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Priority', key: 'priority', render: (row) => <PriorityBadge priority={row.priority} /> },
    { label: 'Due Date', key: 'due_date' }
  ];

  const filteredTasks = tasks.filter(task => {
    if (statusFilter !== 'all' && task.status !== statusFilter) return false;
    if (projectFilter !== 'all' && task.project.toString() !== projectFilter) return false;
    return true;
  });

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Manage all tasks across projects</p>
        </div>
        <Button variant="primary" icon={<MdAdd />} onClick={() => setIsModalOpen(true)}>New Task</Button>
      </div>

      <div className="toolbar glass">
        <div className="filter-group">
          <select className="filter-select" value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)}>
            <option value="all">All Projects</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="testing">Testing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div className="toolbar-actions">
          <div className="view-toggle">
            <button className={`toggle-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}><MdViewList /></button>
            <button className={`toggle-btn ${view === 'kanban' ? 'active' : ''}`} onClick={() => setView('kanban')}><MdViewKanban /></button>
            <button className={`toggle-btn ${view === 'calendar' ? 'active' : ''}`} onClick={() => setView('calendar')}><MdCalendarMonth /></button>
          </div>
        </div>
      </div>

      <div className="tasks-content">
        {loading ? (
          <div className="placeholder-view">Loading tasks...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <>
            {view === 'kanban' && <KanbanBoard tasks={filteredTasks} />}
            {view === 'list' && <Table columns={columns} data={filteredTasks} />}
            {view === 'calendar' && <TaskCalendar tasks={filteredTasks} projects={projects} />}
          </>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task" size="md">
        <TaskForm 
          onSubmit={handleCreateTask} 
          onCancel={() => setIsModalOpen(false)} 
          projects={projects} 
          users={users} 
        />
      </Modal>
    </div>
  );
};

export default Tasks;
