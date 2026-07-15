import React, { useEffect, useState } from 'react';
import './Scholarships.css';

function Scholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState('');

  useEffect(() => {
    // Fetch Gemini-generated intro/info for the Scholarships page
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Write a professional, informative introduction for a Scholarships page for Kashmiri students, including why scholarships matter, how to apply, and how EduBridge Kashmir helps.',
        language: 'english'
      })
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));

    fetch('/api/scholarships')
      .then(res => res.json())
      .then(data => {
        setScholarships(data.scholarships || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="scholarships-page">
      <header className="scholarships-header">
        <h2>Scholarships</h2>
        <p>Find scholarships for students, women, and minorities. See eligibility, deadlines, and application links.</p>
      </header>
      <section className="scholarships-info">
        {info && <div className="scholarships-intro">{info}</div>}
      </section>
      <section className="scholarships-list">
        {loading ? (
          <div className="scholarships-loading">Finding the best scholarships and information for you...</div>
        ) : scholarships.length === 0 ? (
          <div className="scholarships-empty">No scholarships found.</div>
        ) : (
          scholarships.map(scholarship => (
            <div className="scholarship-card" key={scholarship.id}>
              <h3>{scholarship.name}</h3>
              <p><strong>Provider:</strong> {scholarship.provider}</p>
              <p><strong>Amount:</strong> {scholarship.amount}</p>
              <p><strong>Eligibility:</strong> {scholarship.eligibility}</p>
              <p><strong>Deadline:</strong> {scholarship.deadline ? new Date(scholarship.deadline).toLocaleDateString() : 'N/A'}</p>
              <p><strong>Target Group:</strong> {scholarship.target_group}</p>
              <p><a href={scholarship.application_link} target="_blank" rel="noopener noreferrer">Apply Now</a></p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Scholarships;
