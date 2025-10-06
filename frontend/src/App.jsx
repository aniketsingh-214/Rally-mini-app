import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Explore from './pages/Explore';
import EventDetails from './pages/EventDetails';
import Checkout from './pages/Checkout';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />
      <Routes>
        <Route path="/" element={<Explore />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  );
}
