import { Link } from 'react-router-dom';
import AvatarList from './AvatarList';

export default function EventCard({ event }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex gap-4">
      <div className="w-24 h-24 rounded-lg bg-gray-100 flex-shrink-0 flex items-center justify-center">
        <span className="text-xs text-gray-500">{event.sport}</span>
      </div>
      <div className="flex-1">
        <div className="flex justify-between">
          <h3 className="font-semibold">{event.title}</h3>
          <div className="text-indigo-600 font-bold">₹{event.price}</div>
        </div>
        <p className="text-sm text-gray-600 mt-1">{event.organizer}</p>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{event.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <AvatarList avatars={event.joining} />
          <Link to={`/events/${event.id}`} className="text-sm bg-indigo-600 text-white px-3 py-1 rounded-lg">View</Link>
        </div>
      </div>
    </div>
  );
}
