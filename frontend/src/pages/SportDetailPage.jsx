import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function SportDetailPage() {
  const { sportId } = useParams(); // <-- Changed gameId to sportId
  const [sport, setSport] = useState(null); // <-- Changed game to sport
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSportDetails = async () => { // <-- Changed fetchGameDetails
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/sports/${sportId}`); // <-- Changed API endpoint
        setSport(response.data); // <-- Changed setGame to setSport
        setError(null);
      } catch (err) {
        setError('Could not load sport details. The sport may not exist.');
        setSport(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSportDetails();
  }, [sportId]); // <-- Changed gameId to sportId

  if (loading) {
    return <div className="container"><h2>Loading sport details...</h2></div>;
  }
  
  if (error) {
    return (
      <div className="container">
        <h2>Error</h2>
        <p>{error}</p>
        <Link to="/dashboard" className="btn">&larr; Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>{sport.name}</h1>
      <img src={sport.image} alt={sport.name} style={{ width: '100%', maxWidth: '600px', borderRadius: '8px', marginBottom: '1rem' }}/>
      <p style={{ fontSize: '1.1em', fontWeight: 'bold' }}>{sport.description}</p>
      
      <div style={{ margin: '2rem 0', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: 'white', textAlign: 'left' }}>
        <h3>More Details</h3>
        <p>{sport.details}</p>
      </div>

      <Link to="/dashboard" className="btn">
        &larr; Back to Dashboard
      </Link>
    </div>
  );
}

export default SportDetailPage;