import React, { useState, useEffect } from 'react';
import { getTasks } from '../api/tasks';
import { getProjects } from '../api/projects';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import TaskCalendar from '../components/Tasks/TaskCalendar';
import './CalendarView.css';

const CalendarView = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tasksRes, projectsRes] = await Promise.all([
        getTasks(),
        getProjects()
      ]);
      setTasks(tasksRes.data.results || tasksRes.data);
      setProjects(projectsRes.data.results || projectsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">View your tasks across the month</p>
        </div>
      </div>
      <TaskCalendar tasks={tasks} projects={projects} />
    </div>
  );
};

export default CalendarView;
