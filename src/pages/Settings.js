import React, { useState, useContext, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { UserContext } from "../context/UserContext";
import "../styles.css"; // animations

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { username, updateUsername } = useContext(UserContext);
  const [nameInput, setNameInput] = useState(username);

  useEffect(() => {
    setNameInput(username);
  }, [username]);

  const save = () => {
    updateUsername(nameInput);
    alert("Saved");
  };

  return (
    <div className="card fade-in-up">
      <div className="card-body">
        <h5 className="fade-in-delay-1">Settings</h5>

        <div className="mb-3 fade-in-delay-2">
          <label className="form-label">Display name</label>
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="form-control"
          />
          <div className="form-text">
            This name will appear on the dashboard.
          </div>
        </div>

        <div className="mb-3 fade-in-delay-3">
          <label className="form-label">Theme</label>
          <div>
            <button
              className="btn btn-sm btn-outline-primary me-2"
              onClick={toggleTheme}
            >
              Toggle Theme (current: {theme})
            </button>
          </div>
        </div>

        <div className="fade-in-delay-4">
          <button className="btn btn-primary" onClick={save}>
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
