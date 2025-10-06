import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { bookEvent } from '../api';

export default function Checkout() {
  const { state } = useLocation();
  const nav = useNavigate();
  const [name, setName] = useState('You');
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  if (!state?.event) return <div className="p-6">No booking selected.</div>;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const res = await bookEvent({ eventId: state.event.id, dateId: state.date.id, user: { name } });
      setConfirmation(res.confirmation);
    } catch{
      alert('Booking failed — try again');
    }
    setLoading(false);
  };

  if (confirmation) {
    return (
      <div className="max-w-xl mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold">Booking Confirmed 🎉</h2>
        <p className="mt-3">Confirmation id: <span className="font-mono">{confirmation.id}</span></p>
        <p className="mt-2">Event: {state.event.title}</p>
        <button onClick={() => nav('/')} className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg">Back to Explore</button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-xl font-semibold">Checkout</h2>
      <p className="text-sm text-gray-600 mt-1">{state.event.title} • {new Date(state.date.datetime).toLocaleString()}</p>

      <div className="mt-4">
        <label className="block text-sm">Your name</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="mt-2 w-full p-3 rounded-lg border"
        />
      </div>

      <div className="mt-6 flex gap-2">
        <button
          onClick={handleConfirm}
          disabled={loading}
          className={`flex-1 p-3 rounded-lg ${loading ? 'bg-gray-300' : 'bg-indigo-600 text-white'}`}
        >
          {loading ? 'Booking...' : 'Confirm Booking'}
        </button>
        <button onClick={() => nav(-1)} className="p-3 rounded-lg bg-white border">Back</button>
      </div>
    </div>
  );
}
