const express = require('express');
const cors = require('cors');
const mockEvents = require('./data/mockEvents');
const bodyParser = require('express').json;

const app = express();
app.use(cors());
app.use(bodyParser());

app.get('/api/events', (req, res) => {
  const { sport } = req.query;
  let events = mockEvents;
  if (sport) events = events.filter(e => e.sport.toLowerCase() === sport.toLowerCase());
  res.json(events);
});

app.get('/api/events/:id', (req, res) => {
  const e = mockEvents.find(x => x.id === req.params.id);
  if (!e) return res.status(404).json({ message: 'Event not found' });
  res.json(e);
});

app.post('/api/book', (req, res) => {
  const { eventId, dateId, user } = req.body || {};
  if (!eventId || !dateId || !user) return res.status(400).json({ message: 'Missing fields' });
  const event = mockEvents.find(x => x.id === eventId);
  if (!event) return res.status(404).json({ message: 'Event not found' });

  const confirmation = {
    id: 'bk_' + Date.now(),
    eventId,
    dateId,
    user,
    status: 'CONFIRMED'
  };

  return res.json({ confirmation });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Rally mock backend running on http://localhost:${PORT}`));
