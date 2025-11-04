// A fake database
// A fake database of registered players
// A fake database of registered players
// A fake database of registered players
const players = [
  {
    id: 1,
    name: 'Player One',
    registrationNumber: 'P12345',
    dateOfBirth: '2005-08-15'
  },
  {
    id: 2,
    name: 'Player Two',
    registrationNumber: 'P67890',
    dateOfBirth: '2004-03-22'
  },
  {
    id: 3,
    name: 'Player Three',
    registrationNumber: 'P55555',
    dateOfBirth: '2006-11-01'
  }
];

// The sports database with CORRECTED local image paths
const sports = [
  {
    id: 1,
    name: 'Cricket',
    description: 'A bat-and-ball game played between two teams of eleven players.',
    details: 'Major leagues: IPL, Ranji Trophy. Icons: Virat Kohli, Rohit Sharma, M.S. Dhoni.',
    image: '/images/cricket.jpeg',
    equipment: ['Cricket Bat', 'Ball', 'Pads', 'Gloves', 'Helmet', 'Stumps'],
    dietTips: ['High-carb meals for energy before a match.', 'Lean protein for muscle repair.', 'Stay hydrated.'],
    keyExercises: ['Net practice (batting/bowling)', 'Fielding drills', 'Sprints and core strength exercises.']
  },
  {
    id: 2,
    name: 'Kabaddi',
    description: 'A full-contact team sport combining wrestling, agility, and breath control.',
    details: 'League: Pro Kabaddi League. International success: India dominates globally.',
    image: '/images/kabbadi.jpeg',
    equipment: ['None (played on a mat)', 'Team jersey and shorts'],
    dietTips: ['Focus on strength and stamina.', 'Complex carbs like whole grains.', 'Protein-rich diet.'],
    keyExercises: ['Agility drills', 'Continuous raiding practice', 'Defensive hold practice.']
  },
  {
    id: 3,
    name: 'Field Hockey',
    description: 'India’s national sport (historically) — eight Olympic gold medals!',
    details: 'Revival in progress with Hockey India League and strong women’s team.',
    image: '/images/hockey.jpeg',
    equipment: ['Hockey Stick', 'Ball', 'Shin guards', 'Mouthguard'],
    dietTips: ['Carbohydrates for endurance.', 'Iron-rich foods for oxygen transport.'],
    keyExercises: ['Dribbling skills', 'Passing and receiving drills', 'Endurance running.']
  },
  {
    id: 4,
    name: 'Badminton',
    description: 'A popular racquet sport known for its fast-paced rallies.',
    details: 'Massively popular thanks to players like P.V. Sindhu and Saina Nehwal.',
    image: '/images/badmenton.jpeg',
    equipment: [], dietTips: [], keyExercises: []
  },
  {
    id: 5,
    name: 'Wrestling',
    description: 'Traditional “Akhara” style meets Olympic freestyle.',
    details: 'Legends: Sushil Kumar, Bajrang Punia, Sakshi Malik.',
    image: '/images/wrestling.jpeg',
    equipment: [], dietTips: [], keyExercises: []
  },
  {
    id: 6,
    name: 'Football (Soccer)',
    description: 'The world\'s most popular sport, growing rapidly in India.',
    details: 'Leagues: Indian Super League (ISL), I-League.',
    image: '/images/football.jpeg', // Corrected path
    equipment: [], dietTips: [], keyExercises: []
  },
  {
    id: 7,
    name: 'Athletics (Track & Field)',
    description: 'From sprinting to javelin — India’s Olympic glory shines here.',
    details: 'Neeraj Chopra (gold 🥇 Tokyo 2020) is a national icon.',
    image: '/images/athlete.jpeg', // Corrected path
    equipment: [], dietTips: [], keyExercises: []
  },
  {
    id: 8,
    name: 'Weightlifting',
    description: 'An explosive power sport testing maximal strength.',
    details: 'Mirabai Chanu brought Olympic silver home. Popular in the northeast.',
    image: '/images/weght.jpeg', // Corrected path
    equipment: [], dietTips: [], keyExercises: []
  },
  {
    id: 9,
    name: 'Boxing',
    description: 'A combat sport emphasizing speed, agility, and power.',
    details: 'Strong grassroots programs; medals at world level.',
    image: '/images/boxer.jpeg', // Corrected path
    equipment: [], dietTips: [], keyExercises: []
  },
  {
    id: 10,
    name: 'Emerging Sports',
    description: 'Includes Kho-Kho, Shooting, Archery, and Tennis.',
    details: 'Shooting & Archery are India’s consistent Olympic medal hopes.',
    image: '/images/emerging.jpeg', // Corrected path
    equipment: [], dietTips: [], keyExercises: []
  }
];

// Export both arrays
module.exports = { players, sports };