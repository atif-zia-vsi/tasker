import React, { useMemo, useState, useEffect } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onRemove, onToggle, onEdit }) => {
  const [removingIds, setRemovingIds] = useState([]);

  const handleRemove = (id) => {
    setRemovingIds((prev) => [...prev, id]);
    // Wait for animation before actually removing
    setTimeout(() => {
      onRemove(id);
      setRemovingIds((prev) => prev.filter((rid) => rid !== id));
    }, 300); // matches CSS animation duration
  };

  // useMemo so list re-renders minimally
  const list = useMemo(() => {
    return tasks.map((t) => (
      <TaskItem
        key={t.id}
        task={t}
        onRemove={handleRemove}
        onToggle={onToggle}
        onEdit={onEdit}
        className={removingIds.includes(t.id) ? 'task-removing' : ''}
      />
    ));
  }, [tasks, onToggle, onEdit, removingIds]);

  if (!tasks.length) {
    return (
      <div className="text-center text-muted py-4 fade-in">
        No tasks yet — add one!
      </div>
    );
  }

  return <ul className="list-group">{list}</ul>;
};

export default React.memo(TaskList);
