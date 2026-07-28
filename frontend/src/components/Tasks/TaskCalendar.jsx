import React, { useState } from 'react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, parseISO 
} from 'date-fns';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import '../../pages/CalendarView.css';

const TaskCalendar = ({ tasks = [], projects = [] }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderHeader = () => {
    return (
      <div className="calendar-header glass">
        <button onClick={prevMonth} className="nav-btn"><MdChevronLeft /></button>
        <h2>{format(currentMonth, 'MMMM yyyy')}</h2>
        <button onClick={nextMonth} className="nav-btn"><MdChevronRight /></button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div className="col col-center" key={i}>
          {format(addDays(startDate, i), 'EEEE')}
        </div>
      );
    }
    return <div className="days row">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = '';

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;

        // Find tasks and projects for this day
        const dayTasks = tasks.filter(t => t.due_date && isSameDay(parseISO(t.due_date), cloneDay));
        const dayProjects = projects.filter(p => p.end_date && isSameDay(parseISO(p.end_date), cloneDay));

        days.push(
          <div
            className={`col cell ${!isSameMonth(day, monthStart) ? 'disabled' : isSameDay(day, new Date()) ? 'selected' : ''}`}
            key={day.toString()}
          >
            <span className="number">{formattedDate}</span>
            <div className="day-tasks">
              {dayProjects.map(p => (
                <div key={`p-${p.id}`} className="task-badge project-badge" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                  [Project] {p.name}
                </div>
              ))}
              {dayTasks.map(t => (
                <div key={`t-${t.id}`} className={`task-badge priority-${t.priority}`}>
                  {t.title}
                </div>
              ))}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="row" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="body">{rows}</div>;
  };

  return (
    <div className="calendar">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </div>
  );
};

export default TaskCalendar;
