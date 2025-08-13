import React, { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';

const TaskItem = ({ task, onRemove, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const inputRef = useRef(null);

  const startEdit = () => {
    setIsEditing(true);
    setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
  };

  const saveEdit = useCallback(() => {
    if (draft.trim() === '') return;
    onEdit(task.id, draft.trim());
    setIsEditing(false);
  }, [draft, onEdit, task.id]);

  const keyHandler = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') {
      setDraft(task.title);
      setIsEditing(false);
    }
  };

  return (
    <li
      className={`list-group-item d-flex align-items-start justify-content-between task-item ${
        task.completed ? 'task-completed' : ''
      }`}
    >
      <div className="d-flex align-items-start">
        <input
          type="checkbox"
          className="form-check-input me-3 mt-1"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`toggle-${task.title}`}
        />

        <div>
          {isEditing ? (
            <>
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={keyHandler}
                className="form-control form-control-sm edit-input"
                style={{ minWidth: 220 }}
              />
              <div className="mt-2">
                <button
                  className="btn btn-sm btn-success me-2"
                  onClick={saveEdit}
                >
                  Save
                </button>
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    setIsEditing(false);
                    setDraft(task.title);
                  }}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <h6
                className={`mb-1 ${
                  task.completed
                    ? 'text-decoration-line-through text-muted'
                    : ''
                }`}
              >
                {task.title}
              </h6>
              <small className="text-muted">
                {task.description || 'No description'}
              </small>
              <div className="mt-2">
                <Link to={`/task/${task.id}`} className="me-2">
                  Details
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {!isEditing && (
        <div>
          <button
            className="btn btn-sm btn-outline-primary me-2 rename-btn"
            onClick={startEdit}
          >
            Rename
          </button>
          <button
            className="btn btn-sm btn-outline-danger remove-btn"
            onClick={() => onRemove(task.id)}
          >
            Remove
          </button>
        </div>
      )}
    </li>
  );
};

export default React.memo(TaskItem);
