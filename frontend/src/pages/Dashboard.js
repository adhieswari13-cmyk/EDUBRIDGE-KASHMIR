import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [info, setInfo] = useState('');

  useEffect(() => {
    // Fetch Gemini-generated intro/info for the Dashboard page
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Write a professional, welcoming introduction for a student dashboard page for EduBridge Kashmir, highlighting the features and how to use them.',
        language: 'english'
      })
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h2>Dashboard</h2>
        <p>Welcome to your personalized dashboard. Here you can track your progress, access resources, and get updates.</p>
      </header>
      <section className="dashboard-info">
        {info && <div className="dashboard-intro">{info}</div>}
      </section>
      <section className="dashboard-widgets">
        <div className="dashboard-widget">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/colleges">Browse Colleges</a></li>
            <li><a href="/scholarships">Find Scholarships</a></li>
            <li><a href="/alumni">Alumni Stories</a></li>
            <li><a href="/aichat">AI Career Chat</a></li>
          </ul>
        </div>
        <div className="dashboard-widget">
          <h3>Career Assessment</h3>
          <p>Take our <a href="/career-assessment">Career Assessment</a> to discover your ideal stream and career path.</p>
        </div>
        <div className="dashboard-widget">
          <h3>ROI Calculator</h3>
          <p>Estimate the return on investment for your chosen course using our <a href="/roi-calculator">ROI Calculator</a>.</p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
