const { nanoid } = require('nanoid');

const now = Date.now();

const mockEvents = [
  {
    id: 'evt1',
    title: 'Sunday Social Tennis',
    sport: 'Tennis',
    price: 150,
    organizer: 'GreenCourt Club',
    description: 'Casual doubles. Beginners welcome. Bring water and a smile!',
    image: '/images/tennis.jpg',
    dates: [
      { id: nanoid(), datetime: new Date(now + 1000 * 60 * 60 * 24).toISOString() },
      { id: nanoid(), datetime: new Date(now + 1000 * 60 * 60 * 48).toISOString() }
    ],
    joining: [
      { name: 'Asha', avatar: null },
      { name: 'Rahul', avatar: null }
    ]
  },
  {
    id: 'evt2',
    title: 'Weekend Football Pickup',
    sport: 'Football',
    price: 100,
    organizer: 'City Fields',
    description: '5-a-side friendly match. All skill levels. Shin pads recommended.',
    image: '/images/football.jpg',
    dates: [
      { id: nanoid(), datetime: new Date(now + 1000 * 60 * 60 * 72).toISOString() }
    ],
    joining: [
      { name: 'Neha', avatar: null },
      { name: 'Sahil', avatar: null },
      { name: 'Priya', avatar: null }
    ]
  },
  {
    id: 'evt3',
    title: 'Basketball Coaching — Beginner',
    sport: 'Basketball',
    price: 300,
    organizer: 'HoopLab Coaching',
    description: '2-hour class focusing on fundamentals. Drills + small games.',
    image: '/images/basketball.jpg',
    dates: [
      { id: nanoid(), datetime: new Date(now + 1000 * 60 * 60 * 24 * 7).toISOString() }
    ],
    joining: [
      { name: 'Kabir', avatar: null }
    ]
  }
];

module.exports = mockEvents;
