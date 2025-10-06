import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">Rally</Link>
        <nav className="space-x-4 text-sm text-gray-600">
          <Link to="/">Explore</Link>
          <a href="#" className="hidden sm:inline">How it works</a>
        </nav>
      </div>
    </header>
  );
}
