import React, { useState, useCallback, useMemo, useRef } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';
import TaskFilter from '../components/TaskFilter';
import '../styles.css'; // animations

const Tasks = () => {
  const { tasks, dispatch } = useTasks();
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const titleRef = useRef(null);

  const addTask = useCallback(() => {
    const t = title.trim();
    if (!t) return;
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      title: t,
      description: description.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
    setTitle('');
    setDescription('');
    titleRef.current && titleRef.current.focus();
  }, [title, description, dispatch]);

  const removeTask = useCallback((id) => {
    if (window.confirm('Remove task?')) dispatch({ type: 'REMOVE_TASK', payload: id });
  }, [dispatch]);

  const toggleTask = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  }, [dispatch]);

  const editTask = useCallback((id, newTitle) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    dispatch({ type: 'EDIT_TASK', payload: { ...task, title: newTitle } });
  }, [dispatch, tasks]);

  const filtered = useMemo(() => {
    return tasks.filter(t => {
      if (filter === 'all') return true;
      if (filter === 'pending') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    });
  }, [tasks, filter]);

  return (
    <div className="row fade-in-up">
      <div className="col-lg-5 mb-4 fade-in-delay-1">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">Add New Task</h5>
            <div className="mb-2 fade-in-delay-2">
              <input
                ref={titleRef}
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                className="form-control"
                placeholder="Task title"
              />
            </div>
            <div className="mb-3 fade-in-delay-3">
              <textarea
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                className="form-control"
                rows="3"
                placeholder="Description (optional)"
              ></textarea>
            </div>
            <div className="d-flex fade-in-delay-4">
              <button className="btn btn-primary me-2" onClick={addTask}>Add Task</button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => { setTitle(''); setDescription(''); }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 fade-in-delay-5">
          <h6>Filter</h6>
          <TaskFilter filter={filter} setFilter={setFilter} />
        </div>
      </div>

      <div className="col-lg-7 fade-in-delay-3">
        <div className="card fade-in-up">
          <div className="card-body">
            <h5 className="card-title">Tasks</h5>
            <TaskList
              tasks={filtered}
              onRemove={removeTask}
              onToggle={toggleTask}
              onEdit={editTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
