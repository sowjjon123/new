import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function DashboardPage() {
  const [playerName, setPlayerName] = useState('');
  const [sports, setSports] = useState([]); // <-- Changed games to sports
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPlayerName = localStorage.getItem('playerName');
    if (storedPlayerName) {
      setPlayerName(storedPlayerName);
    } else {
      navigate('/login');
      return;
    }

    const fetchSports = async () => { // <-- Changed fetchGames to fetchSports
      try {
        const response = await axios.get('http://localhost:5000/api/sports'); // <-- Changed API endpoint
        setSports(response.data); // <-- Changed setGames to setSports
      } catch (error) {
        console.error("Failed to fetch sports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSports();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('playerName');
    navigate('/login');
  };

  if (loading) {
    return <div className="container"><h2>Loading Dashboard...</h2></div>;
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Welcome, {playerName}!</h1>
        <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
      </div>
      <h2>Select a Sport to Explore</h2>
      <div className="game-grid">
        {sports.map((sport) => ( // <-- Changed games.map to sports.map
          <Link to={`/sport/${sport.id}`} key={sport.id} className="game-card-link"> {/* <-- Changed /game to /sport */}
            <div className="game-card">
              <img src={sport.image} alt={sport.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px', marginBottom: '10px' }} />
              <h3>{sport.name}</h3>
              <p style={{ fontSize: '0.9em', color: '#666' }}>{sport.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;