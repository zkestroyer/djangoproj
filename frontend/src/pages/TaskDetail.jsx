import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MdEdit, MdDelete, MdSend, MdAdd } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import FileUpload from '../components/Common/FileUpload';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import { getTask, deleteTask, getSubtasks, createSubtask, updateSubtask, getComments, createComment } from '../api/tasks';
import './TaskDetail.css';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [comment, setComment] = useState('');
  const [task, setTask] = useState(null);
  const [subtasks, setSubtasks] = useState([]);
  const [comments, setComments] = useState([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [taskRes, subRes, commentsRes] = await Promise.all([
        getTask(id),
        getSubtasks({ task: id }),
        getComments(id)
      ]);
      setTask(taskRes.data);
      setSubtasks(subRes.data.results || subRes.data);
      setComments(commentsRes.data.results || commentsRes.data);
    } catch (err) {
      toast.error('Failed to load task details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubtask = async () => {
    if (!newSubtaskTitle.trim()) return;
    try {
      await createSubtask({ title: newSubtaskTitle, task: id, is_completed: false });
      setNewSubtaskTitle('');
      const subRes = await getSubtasks({ task: id });
      setSubtasks(subRes.data.results || subRes.data);
    } catch (err) {
      toast.error('Failed to add subtask');
    }
  };

  const handleToggleSubtask = async (subtask) => {
    try {
      await updateSubtask(subtask.id, { is_completed: !subtask.is_completed });
      const subRes = await getSubtasks({ task: id });
      setSubtasks(subRes.data.results || subRes.data);
    } catch (err) {
      toast.error('Failed to update subtask');
    }
  };

  const handleAddComment = async () => {
    if (!comment.trim()) return;
    try {
      await createComment({ task: id, content: comment });
      setComment('');
      const commentsRes = await getComments(id);
      setComments(commentsRes.data.results || commentsRes.data);
    } catch (err) {
      toast.error('Failed to add comment');
    }
  };

  const handleDeleteTask = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        toast.success('Task deleted');
        navigate('/tasks');
      } catch (err) {
        toast.error('Failed to delete task');
      }
    }
  };

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  if (!task) return <div className="page-layout">Task not found</div>;

  const progress = subtasks.length > 0 
    ? (subtasks.filter(t => t.is_completed).length / subtasks.length) * 100 
    : 0;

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
            <Button variant="danger" icon={<MdDelete />} onClick={handleDeleteTask}>Delete</Button>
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
                <span>{subtasks.filter(t => t.is_completed).length}/{subtasks.length}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
            <div className="subtasks-list">
              {subtasks.map(st => (
                <label className="subtask-item" key={st.id}>
                  <input type="checkbox" checked={st.is_completed} onChange={() => handleToggleSubtask(st)} />
                  <span className={st.is_completed ? 'completed-text' : ''}>{st.title}</span>
                </label>
              ))}
            </div>
            <div className="add-subtask">
              <input 
                type="text" 
                placeholder="Add a new subtask..." 
                className="subtask-input" 
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
              />
              <Button variant="ghost" size="sm" icon={<MdAdd />} onClick={handleAddSubtask}>Add</Button>
            </div>
          </Card>

          <Card title="Attachments">
            <FileUpload />
          </Card>

          <Card title="Comments">
            <div className="comments-list">
              {comments.length === 0 ? (
                <div className="placeholder-view"><p>No comments yet.</p></div>
              ) : (
                comments.map(c => (
                  <div key={c.id} className="comment-item" style={{display: 'flex', gap: '10px', marginBottom: '15px'}}>
                    <Avatar firstName={c.user.first_name} lastName={c.user.last_name} size="sm" />
                    <div className="comment-content" style={{flex: 1, background: 'var(--bg-tertiary)', padding: '10px', borderRadius: '8px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '5px'}}>
                        <strong>{c.user.first_name} {c.user.last_name}</strong>
                        <small>{new Date(c.created_at).toLocaleString()}</small>
                      </div>
                      <p style={{margin: 0}}>{c.content}</p>
                    </div>
                  </div>
                ))
              )}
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
                <Button variant="primary" icon={<MdSend />} onClick={handleAddComment}>Send</Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="task-side-col">
          <Card title="Task Information">
            <ul className="info-list">
              <li>
                <span className="label">Project</span>
                <span className="value primary-text">Project #{task.project}</span>
              </li>
              <li>
                <span className="label">Assignee</span>
                <div className="value assignee-val">
                  {task.assigned_to ? (
                    <>
                      <Avatar firstName={task.assigned_to.first_name} lastName={task.assigned_to.last_name} size="sm" />
                      <span>{task.assigned_to.first_name} {task.assigned_to.last_name}</span>
                    </>
                  ) : 'Unassigned'}
                </div>
              </li>
              <li>
                <span className="label">Due Date</span>
                <span className="value">{task.due_date || 'No due date'}</span>
              </li>
              <li>
                <span className="label">Estimated Time</span>
                <span className="value">{task.estimated_hours || 0} hrs</span>
              </li>
              <li>
                <span className="label">Logged Time</span>
                <span className="value">{task.actual_hours || 0} hrs</span>
              </li>
              <li>
                <span className="label">Created Date</span>
                <span className="value">{new Date(task.created_at).toLocaleDateString()}</span>
              </li>
            </ul>
            {task.labels && task.labels.length > 0 && (
              <div className="task-labels">
                {task.labels.map(l => <span key={l.id} className="label-badge">{l.name}</span>)}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
