import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Colleges from './pages/Colleges';
import Scholarships from './pages/Scholarships';
import Alumni from './pages/Alumni';
import AIChat from './pages/AIChat';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/aichat" element={<AIChat />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
