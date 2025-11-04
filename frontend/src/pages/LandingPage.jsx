import React from 'react';
import { Link } from 'react-router-dom';
import sportImage from '../assets/sport.jpeg';

function LandingPage() {
  return (
    <div className="container center-content">
      <img
        src={sportImage}
        alt="A sports team huddling on a field"
        className="landing-image"
      />
      <h1>Welcome to the Games Portal</h1>
      <p>Log in to explore our collection of exciting games.</p>
      
      {/* This is the button - It is now active and will be visible */}
      <Link to="/login" className="btn">
        Login to Play
      </Link>
    </div>
  );
}

export default LandingPage;