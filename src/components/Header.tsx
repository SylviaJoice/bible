import { Link } from 'react-router-dom';

export default function Header() {
  return (
   <header className="bg-purple-600 text-white p-4 shadow sticky top-0 z-50">
  <nav className="flex justify-between items-center max-w-6xl mx-auto">
    <h1 className="text-xl font-bold">Bible Verse App</h1>
    <div className="space-x-4">
      <Link to="/" className="hover:underline">Home</Link>
      <Link to="/about" className="hover:underline">About</Link>
    </div>
  </nav>
</header>

  );
}
