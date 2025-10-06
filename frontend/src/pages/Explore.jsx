import { useEffect, useState } from 'react';
import { fetchEvents } from '../api';
import EventCard from '../components/EventCard';

export default function Explore() {
  const [events, setEvents] = useState([]);
  const [sport, setSport] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchEvents(sport).then(data => {
      setEvents(data);
      setLoading(false);
    });
  }, [sport]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold">Explore Events</h1>
      <p className="text-gray-600 mt-1">Pick a sport, see who's joining, and jump in.</p>

      <div className="mt-4 flex gap-2">
        {['', 'Tennis', 'Football', 'Basketball'].map(s => (
          <button
            key={s}
            onClick={() => setSport(s)}
            className={`px-3 py-1 rounded ${sport === s ? 'bg-indigo-600 text-white' : 'bg-gray-100'}`}
          >
            {s === '' ? 'All' : s}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4">
        {loading && <div>Loading...</div>}
        {!loading && events.map(ev => <EventCard key={ev.id} event={ev} />)}
      </div>

      <section className="mt-8 p-4 bg-indigo-50 rounded-lg">
        <h3 className="font-semibold">Why Rally?</h3>
        <p className="text-sm text-gray-700">Quick bookings, trusted organizers, and visible participants so you know the vibe.</p>
      </section>
    </div>
  );
}
