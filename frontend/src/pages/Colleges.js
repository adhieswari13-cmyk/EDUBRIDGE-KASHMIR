import React, { useEffect, useState } from 'react';
import './Colleges.css';

function Colleges() {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState('');

  useEffect(() => {
    // Fetch Gemini-generated intro/info for the Colleges page
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Write a professional, informative introduction for a Colleges page for Kashmiri students, including why college selection matters, what to look for, and how EduBridge Kashmir helps.',
        language: 'english'
      })
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));

    fetch('/api/colleges')
      .then(res => res.json())
      .then(data => {
        setColleges(data.colleges || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="colleges-page">
      <header className="colleges-header">
        <h2>Colleges in Kashmir</h2>
        <p>Browse top colleges, see available courses, cutoffs, and facilities.</p>
      </header>
      <section className="colleges-info">
        {info && <div className="colleges-intro">{info}</div>}
      </section>
      <section className="colleges-list">
        {loading ? (
          <div className="colleges-loading">Finding the best colleges and information for you...</div>
        ) : colleges.length === 0 ? (
          <div className="colleges-empty">No colleges found.</div>
        ) : (
          colleges.map(college => (
            <div className="college-card" key={college.id}>
              <h3>{college.name}</h3>
              <p><strong>Location:</strong> {college.location}</p>
              <p><strong>Type:</strong> {college.type}</p>
              <p><strong>Courses:</strong> {JSON.parse(college.courses).join(', ')}</p>
              <p><strong>Cutoff Marks:</strong> {Object.entries(JSON.parse(college.cutoff_marks)).map(([course, mark]) => `${course}: ${mark}`).join(', ')}</p>
              <p><strong>Facilities:</strong> {college.facilities}</p>
              <p><strong>Contact:</strong> {college.contact_info && JSON.parse(college.contact_info).email}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Colleges;
