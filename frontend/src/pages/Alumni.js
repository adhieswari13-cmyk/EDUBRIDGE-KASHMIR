import React, { useEffect, useState } from 'react';
import './Alumni.css';

function Alumni() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState('');

  useEffect(() => {
    // Fetch Gemini-generated intro/info for the Alumni page
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Write a professional, inspiring introduction for an Alumni Success Stories page for Kashmiri students, including the value of alumni stories and how EduBridge Kashmir helps.',
        language: 'english'
      })
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));

    fetch('/api/alumni-stories')
      .then(res => res.json())
      .then(data => {
        setStories(data.stories || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="alumni-page">
      <header className="alumni-header">
        <h2>Alumni Success Stories</h2>
        <p>Read inspiring journeys from our alumni and see where they are now.</p>
      </header>
      <section className="alumni-info">
        {info && <div className="alumni-intro">{info}</div>}
      </section>
      <section className="alumni-list">
        {loading ? (
          <div className="alumni-loading">Finding inspiring alumni stories for you...</div>
        ) : stories.length === 0 ? (
          <div className="alumni-empty">No alumni stories found.</div>
        ) : (
          stories.map(story => (
            <div className="alumni-card" key={story.id}>
              {story.image_url && <img src={story.image_url} alt={story.name} className="alumni-img" />}
              <h3>{story.name}</h3>
              <p><strong>College:</strong> {story.college}</p>
              <p><strong>Course:</strong> {story.course}</p>
              <p><strong>Current Position:</strong> {story.current_position}</p>
              <p className="alumni-story">{story.story}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Alumni;
