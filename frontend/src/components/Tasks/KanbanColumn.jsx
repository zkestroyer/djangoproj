import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { MdAdd } from 'react-icons/md';
import TaskCard from './TaskCard';
import './KanbanColumn.css';

const KanbanColumn = ({ column, tasks }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div className={`kanban-column ${column.id} ${isOver ? 'drag-over' : ''}`}>
      <div className="column-header">
        <h3 className="column-title">{column.title}</h3>
        <span className="column-count">{tasks.length}</span>
      </div>
      
      <div className="column-body" ref={setNodeRef}>
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div className="task-list">
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </SortableContext>
      </div>
      
      <div className="column-footer">
        <button className="add-task-btn">
          <MdAdd /> Add Task
        </button>
      </div>
    </div>
  );
};

export default KanbanColumn;
