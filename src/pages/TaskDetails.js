import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import "../styles.css"; // animations

const TaskDetails = () => {
  const { id } = useParams();
  const { tasks, dispatch } = useTasks();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="alert alert-warning fade-in-up">
        Task not found.{" "}
        <button
          className="btn btn-link p-0"
          onClick={() => navigate("/tasks")}
        >
          Back to tasks
        </button>
      </div>
    );
  }

  return (
    <div className="card fade-in-up">
      <div className="card-header d-flex justify-content-between fade-in-delay-1">
        <h5>Task Details</h5>
        <div className="fade-in-delay-2">
          <button
            className={`btn btn-sm ${
              task.completed ? "btn-success" : "btn-outline-success"
            } me-2`}
            onClick={() =>
              dispatch({ type: "TOGGLE_TASK", payload: task.id })
            }
          >
            {task.completed ? "Completed" : "Mark Completed"}
          </button>
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => navigate("/tasks")}
          >
            Back
          </button>
        </div>
      </div>

      <div className="card-body">
        <h4
          className={`fade-in-delay-3 ${
            task.completed ? "text-decoration-line-through" : ""
          }`}
        >
          {task.title}
        </h4>
        <p className="text-muted fade-in-delay-4">
          {task.description || "No description provided."}
        </p>
        <p className="fade-in-delay-5">
          <small className="text-muted">
            Created at: {new Date(task.createdAt).toLocaleString()}
          </small>
        </p>
      </div>
    </div>
  );
};

export default TaskDetails;
