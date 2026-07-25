import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import PriorityBadge from '../Common/PriorityBadge';
import Avatar from '../Common/Avatar';
import './TaskCard.css';

const TaskCard = ({ task, isDragging }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isNodeDragging,
  } = useSortable({ id: task.id, data: { ...task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getProgress = () => {
    if (!task.subtasks || task.subtasks.length === 0) return 0;
    const completed = task.subtasks.filter(st => st.completed).length;
    return (completed / task.subtasks.length) * 100;
  };

  const progress = getProgress();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card ${isNodeDragging || isDragging ? 'dragging' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className="task-card-header">
        <PriorityBadge priority={task.priority} />
        <span className="task-id">#{task.id}</span>
      </div>
      
      <h4 className="task-card-title">{task.title}</h4>
      
      {task.subtasks && task.subtasks.length > 0 && (
        <div className="task-progress-wrapper">
          <div className="task-progress-bar">
            <div className="task-progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      <div className="task-card-footer">
        <span className="task-date">{task.dueDate}</span>
        {task.assignee && (
          <Avatar 
            firstName={task.assignee.firstName} 
            lastName={task.assignee.lastName} 
            size="sm" 
          />
        )}
      </div>
    </div>
  );
};

export default TaskCard;
