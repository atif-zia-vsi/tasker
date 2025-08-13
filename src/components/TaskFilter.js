import React from 'react';

const TaskFilter = ({ filter, setFilter }) => {
  const handleClick = (value) => {
    if (filter !== value) {
      setFilter(value);
    }
  };

  return (
    <div
      className="btn-group filter-animate"
      role="group"
      aria-label="task-filter"
    >
      <button
        type="button"
        className={`btn filter-btn ${
          filter === 'all' ? 'btn-primary active-filter' : 'btn-outline-primary'
        }`}
        onClick={() => handleClick('all')}
      >
        All
      </button>
      <button
        type="button"
        className={`btn filter-btn ${
          filter === 'pending'
            ? 'btn-primary active-filter'
            : 'btn-outline-primary'
        }`}
        onClick={() => handleClick('pending')}
      >
        Pending
      </button>
      <button
        type="button"
        className={`btn filter-btn ${
          filter === 'completed'
            ? 'btn-primary active-filter'
            : 'btn-outline-primary'
        }`}
        onClick={() => handleClick('completed')}
      >
        Completed
      </button>
    </div>
  );
};

export default React.memo(TaskFilter);
