import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-slate-800 to-slate-700 p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold hover:text-orange-400 transition-colors">
          🎬 CineBook
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-white hover:text-orange-400 transition-colors font-medium">Home</Link>
          <Link to="/movies" className="text-white hover:text-orange-400 transition-colors font-medium">Movies</Link>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search movies..." 
              className="bg-gray-700 text-white px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="text-white hover:text-orange-400 transition-colors">👤 Login</button>
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full hover:scale-105 transition-transform">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar