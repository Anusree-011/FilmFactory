import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function Movies() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/movies')
      setMovies(response.data)
    } catch (error) {
      console.error('Error fetching movies:', error)
      // Fallback data if API fails
      setMovies([
        { _id: 1, title: "Avatar: The Way of Water", genre: "Sci-Fi", duration: "192 min", poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop", price: 12.99 },
        { _id: 2, title: "Top Gun: Maverick", genre: "Action", duration: "130 min", poster: "https://images.unsplash.com/photo-1489599904472-af35ff2c7c3f?w=300&h=450&fit=crop", price: 12.99 }
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center p-8">Loading movies...</div>

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Now Showing</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map(movie => (
          <div key={movie.id} className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform">
            <img src={movie.poster} alt={movie.title} className="w-full h-80 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{movie.title}</h3>
              <p className="text-gray-400 mb-1">{movie.genre} • {movie.duration}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-orange-400 font-bold">${movie.price || 12.99}</span>
                <Link to={`/booking/${movie._id}`} className="bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 rounded hover:scale-105 transition-transform">
                  Book Tickets
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Movies