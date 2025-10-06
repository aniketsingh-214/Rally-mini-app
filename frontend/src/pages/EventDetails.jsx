import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchEvent } from '../api';

export default function EventDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [event, setEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => { fetchEvent(id).then(setEvent); }, [id]);

  if (!event) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold">{event.title}</h1>
      <p className="text-sm text-gray-600">{event.organizer} • ₹{event.price}</p>
      <p className="mt-3 text-gray-700">{event.description}</p>

      <div className="mt-6">
        <h4 className="font-semibold">Who’s joining</h4>
        <div className="flex gap-2 mt-2">
          {event.joining.map((p, i) => (
            <div key={i} className="text-sm text-gray-700">{p.name}</div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold">Choose your date</h4>
        <div className="mt-2 flex flex-col gap-2">
          {event.dates.map(d => (
            <button
              key={d.id}
              onClick={() => setSelectedDate(d)}
              className={`p-3 rounded-lg text-left ${selectedDate?.id === d.id ? 'bg-indigo-600 text-white' : 'bg-gray-100'}`}
            >
              {new Date(d.datetime).toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <button
          disabled={!selectedDate}
          onClick={() => nav('/checkout', { state: { event, date: selectedDate } })}
          className={`flex-1 p-3 rounded-lg ${selectedDate ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
        >
          Proceed to Checkout
        </button>
        <button onClick={() => nav(-1)} className="p-3 rounded-lg bg-white border">Back</button>
      </div>
    </div>
  );
}
