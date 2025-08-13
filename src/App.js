import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import TaskDetails from './pages/TaskDetails';
import Settings from './pages/Settings';
import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <Router>
          <Navbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/task/:id" element={<TaskDetails />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </Router>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
