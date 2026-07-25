import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdViewList, MdViewKanban, MdCalendarMonth } from 'react-icons/md';
import Button from '../components/Common/Button';
import KanbanBoard from '../components/Tasks/KanbanBoard';
import Table from '../components/Common/Table';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import Avatar from '../components/Common/Avatar';
import Modal from '../components/Common/Modal';
import TaskForm from '../components/Tasks/TaskForm';
import './Tasks.css';

const mockTasks = [
  { id: 1, title: 'Design landing page', status: 'completed', priority: 'high', dueDate: '2023-11-01', assignee: { firstName: 'Alice', lastName: 'S' }, projectName: 'Alpha' },
  { id: 2, title: 'Implement login API', status: 'in_progress', priority: 'critical', dueDate: '2023-11-15', assignee: { firstName: 'Bob', lastName: 'J' }, projectName: 'Alpha' },
  { id: 3, title: 'Write unit tests', status: 'pending', priority: 'medium', dueDate: '2023-11-20', assignee: null, projectName: 'Beta' },
  { id: 4, title: 'User acceptance testing', status: 'testing', priority: 'low', dueDate: '2023-11-25', assignee: { firstName: 'Charlie', lastName: 'B' }, projectName: 'Gamma' },
];

const Tasks = () => {
  const [view, setView] = useState('kanban'); // 'list' | 'kanban' | 'calendar'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const columns = [
    { label: 'ID', key: 'id', render: (row) => <span className="task-id-cell">#{row.id}</span> },
    { label: 'Title', key: 'title', render: (row) => <strong>{row.title}</strong> },
    { label: 'Project', key: 'projectName' },
    { label: 'Assignee', key: 'assignee', render: (row) => row.assignee ? <Avatar firstName={row.assignee.firstName} lastName={row.assignee.lastName} size="sm" /> : <span className="unassigned">Unassigned</span> },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Priority', key: 'priority', render: (row) => <PriorityBadge priority={row.priority} /> },
    { label: 'Due Date', key: 'dueDate' }
  ];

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
          <select className="filter-select">
            <option>All Projects</option>
            <option>Alpha</option>
            <option>Beta</option>
          </select>
          <select className="filter-select">
            <option>All Statuses</option>
            <option>Pending</option>
            <option>In Progress</option>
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
        {view === 'kanban' && <KanbanBoard tasks={mockTasks} />}
        {view === 'list' && <Table columns={columns} data={mockTasks} />}
        {view === 'calendar' && (
          <div className="placeholder-view glass">
            <MdCalendarMonth className="placeholder-icon" />
            <h2>Calendar View</h2>
            <p>Coming soon...</p>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task" size="md">
        <TaskForm 
          onSubmit={(data) => { console.log(data); setIsModalOpen(false); }} 
          onCancel={() => setIsModalOpen(false)} 
          projects={[{id: 1, name: 'Alpha'}, {id: 2, name: 'Beta'}]}
          users={[{id: 1, firstName: 'Alice', lastName: 'Smith'}, {id: 2, firstName: 'Bob', lastName: 'Jones'}]}
        />
      </Modal>
    </div>
  );
};

export default Tasks;
