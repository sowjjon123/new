const express = require('express');
const cors = require('cors');
const { players, sports } = require('./db.js'); // <-- Changed games to sports

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Login API route (remains the same)
app.post('/api/login', (req, res) => {
  const { registrationNumber, dateOfBirth } = req.body;
  const player = players.find(
    (p) => p.registrationNumber === registrationNumber && p.dateOfBirth === dateOfBirth
  );
  if (player) {
    res.json({ success: true, message: 'Login successful!', playerName: player.name });
  } else {
    res.status(401).json({ success: false, message: 'Invalid registration number or date of birth.' });
  }
});

// API route to get ALL sports
app.get('/api/sports', (req, res) => { // <-- New route path and uses 'sports'
  res.json(sports);
});

// API route to get a SINGLE sport by its ID
app.get('/api/sports/:id', (req, res) => { // <-- New route path and uses 'sports'
  const sportId = parseInt(req.params.id);
  const sport = sports.find(s => s.id === sportId); // <-- Uses 'sport' variable

  if (sport) {
    res.json(sport);
  } else {
    res.status(404).json({ message: 'Sport not found' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend server is running on http://localhost:${PORT}`);
});