import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MdEdit, MdDelete, MdSend, MdAdd } from 'react-icons/md';
import Button from '../components/Common/Button';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import FileUpload from '../components/Common/FileUpload';
import './TaskDetail.css';

const TaskDetail = () => {
  const { id } = useParams();
  const [comment, setComment] = useState('');

  const task = {
    title: 'Implement User Authentication',
    status: 'in_progress',
    priority: 'high',
    description: 'We need to implement JWT based authentication for the frontend. This includes Login, Register, Forgot Password, and Reset Password flows.',
    projectName: 'Alpha Platform',
    assignee: { firstName: 'Alice', lastName: 'Smith' },
    dueDate: '2023-11-15',
    estimatedHours: 12,
    actualHours: 8,
    labels: ['frontend', 'security'],
    createdDate: '2023-10-20',
    subtasks: [
      { id: 1, title: 'Setup JWT interceptor', completed: true },
      { id: 2, title: 'Build Login page UI', completed: true },
      { id: 3, title: 'Connect Login to API', completed: false },
    ],
    comments: [
      { id: 1, user: { firstName: 'Bob', lastName: 'Jones' }, text: 'I started on the interceptor.', time: '2 days ago' },
    ]
  };

  const progress = (task.subtasks.filter(t => t.completed).length / task.subtasks.length) * 100;

  return (
    <div className="page-layout">
      <div className="task-detail-header glass">
        <div className="header-main">
          <div className="title-section">
            <h1 className="project-title">{task.title}</h1>
            <div className="badges">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
            </div>
          </div>
          <div className="header-actions">
            <Button variant="outline" icon={<MdEdit />}>Edit</Button>
            <Button variant="danger" icon={<MdDelete />}>Delete</Button>
          </div>
        </div>
      </div>

      <div className="task-detail-grid">
        <div className="task-main-col">
          <Card title="Description">
            <p className="task-desc-text">{task.description}</p>
          </Card>

          <Card title="Subtasks">
            <div className="subtasks-progress">
              <div className="progress-text">
                <span>{Math.round(progress)}% Completed</span>
                <span>{task.subtasks.filter(t => t.completed).length}/{task.subtasks.length}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
            <div className="subtasks-list">
              {task.subtasks.map(st => (
                <label className="subtask-item" key={st.id}>
                  <input type="checkbox" defaultChecked={st.completed} />
                  <span className={st.completed ? 'completed-text' : ''}>{st.title}</span>
                </label>
              ))}
            </div>
            <div className="add-subtask">
              <input type="text" placeholder="Add a new subtask..." className="subtask-input" />
              <Button variant="ghost" size="sm" icon={<MdAdd />}>Add</Button>
            </div>
          </Card>

          <Card title="Attachments">
            <FileUpload />
          </Card>

          <Card title="Comments">
            <div className="comments-list">
              {task.comments.map(c => (
                <div className="comment-item" key={c.id}>
                  <Avatar firstName={c.user.firstName} lastName={c.user.lastName} size="sm" />
                  <div className="comment-content">
                    <div className="comment-header">
                      <strong>{c.user.firstName} {c.user.lastName}</strong>
                      <span>{c.time}</span>
                    </div>
                    <p className="comment-text">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="comment-input-area">
              <Avatar firstName="You" size="sm" />
              <div className="comment-input-wrapper">
                <textarea 
                  value={comment} 
                  onChange={(e) => setComment(e.target.value)} 
                  placeholder="Add a comment..."
                  rows="2"
                />
                <Button variant="primary" icon={<MdSend />}>Send</Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="task-side-col">
          <Card title="Task Information">
            <ul className="info-list">
              <li>
                <span className="label">Project</span>
                <span className="value primary-text">{task.projectName}</span>
              </li>
              <li>
                <span className="label">Assignee</span>
                <div className="value assignee-val">
                  <Avatar firstName={task.assignee.firstName} lastName={task.assignee.lastName} size="sm" />
                  <span>{task.assignee.firstName} {task.assignee.lastName}</span>
                </div>
              </li>
              <li>
                <span className="label">Due Date</span>
                <span className="value">{task.dueDate}</span>
              </li>
              <li>
                <span className="label">Estimated Time</span>
                <span className="value">{task.estimatedHours} hrs</span>
              </li>
              <li>
                <span className="label">Logged Time</span>
                <span className="value">{task.actualHours} hrs</span>
              </li>
              <li>
                <span className="label">Created Date</span>
                <span className="value">{task.createdDate}</span>
              </li>
            </ul>
            {task.labels && (
              <div className="task-labels">
                {task.labels.map(l => <span key={l} className="label-badge">{l}</span>)}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
