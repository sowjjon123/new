import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function LoginPage() {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        registrationNumber,
        dateOfBirth,
      });

      if (response.data.success) {
        localStorage.setItem('playerName', response.data.playerName);
        navigate('/dashboard'); // <-- Redirect to a new dashboard page
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleLogin}>
        <h2>Player Login</h2>
        <div className="form-group">
          <label htmlFor="regNum">Registration Number</label>
          <input
            type="text"
            id="regNum"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
            placeholder="e.g., P12345"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="dob">Date of Birth</label>
          <input
            type="date"
            id="dob"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            required
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="btn" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
        <Link to="/" style={{display: 'block', marginTop: '1rem', textAlign: 'center'}}>
          &larr; Back to Home
        </Link>
      </form>
    </div>
  );
}

export default LoginPage;