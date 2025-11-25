import { Link } from 'react-router-dom'

function Home() {
  return (
    <div 
      className="h-screen flex flex-col"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(88, 28, 135, 0.8), rgba(30, 58, 138, 0.8)), url('https://www.cia-france.com/media/1492/les-films-incontournables-du-cinema-w_2500x875.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <nav className="bg-black/30 p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-white text-2xl font-bold hover:text-orange-400 transition-colors">
            🎬 CineBook
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <span className="text-white hover:text-orange-400 transition-colors font-medium cursor-pointer">Home</span>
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
      
      <div className="flex-1 flex items-center justify-center text-center">
        <div>
          <h1 className="text-5xl font-bold mb-4">Welcome to CineBook</h1>
          <p className="text-xl mb-6">Book your favorite movies with ease</p>
          <Link to="/movies" className="bg-gradient-to-r from-orange-500 to-red-500 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
            Explore
          </Link>
        </div>
      </div>
      
      <div className="bg-black/20 p-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-white">Why Choose CineBook?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
              <div className="text-4xl mb-4">🎟️</div>
              <h3 className="text-xl font-bold mb-2 text-white">Easy Booking</h3>
              <p className="text-gray-300 text-sm">Book tickets in just a few clicks</p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
              <div className="text-4xl mb-4">💺</div>
              <h3 className="text-xl font-bold mb-2 text-white">Best Seats</h3>
              <p className="text-gray-300 text-sm">Premium seating options available</p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
              <div className="text-4xl mb-4">🍿</div>
              <h3 className="text-xl font-bold mb-2 text-white">Great Experience</h3>
              <p className="text-gray-300 text-sm">State-of-the-art theaters</p>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="bg-black/40 text-gray-300 p-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">🎬 CineBook</h3>
            <p className="text-sm">Your premier destination for movie bookings. Experience cinema like never before.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-400">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400">Contact</a></li>
              <li><a href="#" className="hover:text-orange-400">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <p className="text-sm mb-2">📧 info@cinebook.com</p>
            <p className="text-sm mb-2">📞 +1 (555) 123-4567</p>
            <p className="text-sm">📍 123 Cinema Street, Movie City</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p className="text-sm">&copy; 2024 CineBook. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Home