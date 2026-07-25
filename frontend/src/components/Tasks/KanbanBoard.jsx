import React, { useState, useEffect } from 'react';
import { DndContext, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors, DragOverlay } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import TaskCard from './TaskCard';
import './KanbanBoard.css';

const COLUMNS = [
  { id: 'pending', title: 'Pending' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'testing', title: 'Testing' },
  { id: 'completed', title: 'Completed' }
];

const KanbanBoard = ({ tasks, onTaskUpdate, onTaskMove }) => {
  const [activeId, setActiveId] = useState(null);
  const [boardData, setBoardData] = useState({});

  useEffect(() => {
    // Group tasks by status
    const initialData = COLUMNS.reduce((acc, col) => {
      acc[col.id] = tasks.filter(t => t.status === col.id);
      return acc;
    }, {});
    setBoardData(initialData);
  }, [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;
    
    const activeId = active.id;
    const overId = over.id;
    if (activeId === overId) return;
    
    // Logic for moving between columns handled in DragEnd for simplicity
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Find columns
    let activeColumn = null;
    let overColumn = null;
    let activeIndex = -1;

    Object.keys(boardData).forEach(colId => {
      const items = boardData[colId];
      if (items.find(t => t.id === activeId)) {
        activeColumn = colId;
        activeIndex = items.findIndex(t => t.id === activeId);
      }
      if (items.find(t => t.id === overId) || colId === overId) {
        overColumn = colId;
      }
    });

    if (!activeColumn || !overColumn) return;

    if (activeColumn !== overColumn) {
      // Move to different column
      const activeItem = boardData[activeColumn][activeIndex];
      const updatedItem = { ...activeItem, status: overColumn };
      
      const newActiveCol = [...boardData[activeColumn]];
      newActiveCol.splice(activeIndex, 1);
      
      const newOverCol = [...boardData[overColumn], updatedItem];
      
      setBoardData(prev => ({
        ...prev,
        [activeColumn]: newActiveCol,
        [overColumn]: newOverCol
      }));
      
      if (onTaskMove) onTaskMove(activeId, overColumn);
    }
  };

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null;

  return (
    <div className="kanban-wrapper glass">
      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCorners} 
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          {COLUMNS.map(col => (
            <KanbanColumn 
              key={col.id}
              column={col}
              tasks={boardData[col.id] || []}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default KanbanBoard;
