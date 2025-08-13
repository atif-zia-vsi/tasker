import React, { useMemo, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useTasks } from "../context/TaskContext";
import { Link } from "react-router-dom";
import "../styles.css"; // make sure animations are defined here

const Dashboard = () => {
  const { username } = useContext(UserContext);
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  const recent = tasks.slice().reverse().slice(0, 3);

  return (
    <div className="fade-in">
      {/* Welcome Banner */}
      <div className="p-4 rounded-3 mb-4 slide-in-top banner-bg">
        <h2 className="mb-1">Welcome, {username} </h2>
        <p className="mb-0">
          This is your dashboard — quick summary of your tasks.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4 fade-in-delay-1">
          <div className="card h-100">
            <div className="card-body">
              <h6 className="card-title">Total Tasks</h6>
              <h3>{stats.total}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 fade-in-delay-2">
          <div className="card h-100 border-success">
            <div className="card-body">
              <h6 className="card-title">Completed</h6>
              <h3 className="text-success">{stats.completed}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 fade-in-delay-3">
          <div className="card h-100 border-warning">
            <div className="card-body">
              <h6 className="card-title">Pending</h6>
              <h3 className="text-warning">{stats.pending}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="card fade-in-up">
        <div className="card-body">
          <h5>Recent Tasks</h5>
          {recent.length ? (
            <ul className="list-group list-group-flush">
              {recent.map((r, index) => (
                <li
                  key={r.id}
                  className={`list-group-item d-flex justify-content-between align-items-start fade-in-delay-${index +
                    1}`}
                >
                  <div>
                    <strong
                      className={
                        r.completed
                          ? "text-decoration-line-through text-muted"
                          : ""
                      }
                    >
                      {r.title}
                    </strong>
                    <div>
                      <small className="text-muted">
                        {r.description || "No description"}
                      </small>
                    </div>
                  </div>
                  <div>
                    <Link
                      to={`/task/${r.id}`}
                      className="btn btn-sm btn-outline-primary open"
                    >
                      Open
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-muted">
              No tasks found. <Link to="/tasks">Create one</Link>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
