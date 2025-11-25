import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Booking() {
  const { movieId } = useParams()
  const navigate = useNavigate()
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedTime, setSelectedTime] = useState('')

  const movie = { title: "Avatar: The Way of Water", price: 12.99 }
  const times = ["2:00 PM", "5:00 PM", "8:00 PM", "11:00 PM"]
  
  const seats = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    row: String.fromCharCode(65 + Math.floor(i / 10)),
    number: (i % 10) + 1,
    occupied: Math.random() < 0.3
  }))

  const toggleSeat = (seatId) => {
    if (seats.find(s => s.id === seatId)?.occupied) return
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    )
  }

  const handleBooking = async () => {
    if (selectedSeats.length && selectedTime) {
      try {
        const bookingData = {
          movieId,
          movieTitle: movie.title,
          seats: selectedSeats.length,
          showtime: selectedTime,
          total: selectedSeats.length * movie.price
        }
        
        await axios.post('http://localhost:5001/api/bookings', bookingData)
        
        navigate('/confirmation', { 
          state: { 
            movie: movie.title, 
            seats: selectedSeats.length, 
            time: selectedTime, 
            total: selectedSeats.length * movie.price 
          }
        })
      } catch (error) {
        console.error('Booking failed:', error)
        alert('Booking failed. Please try again.')
      }
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Book Tickets - {movie.title}</h1>
      
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3">Select Showtime</h3>
        <div className="flex gap-3">
          {times.map(time => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`px-4 py-2 rounded ${selectedTime === time ? 'bg-orange-500' : 'bg-gray-700'} hover:bg-orange-600 transition-colors`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3">Select Seats</h3>
        <div className="bg-gray-700 p-2 text-center mb-4 rounded">SCREEN</div>
        <div className="grid grid-cols-10 gap-2 max-w-md mx-auto">
          {seats.map(seat => (
            <button
              key={seat.id}
              onClick={() => toggleSeat(seat.id)}
              className={`w-8 h-8 rounded text-xs ${
                seat.occupied 
                  ? 'bg-red-500 cursor-not-allowed' 
                  : selectedSeats.includes(seat.id)
                    ? 'bg-orange-500'
                    : 'bg-green-500 hover:bg-green-600'
              }`}
              disabled={seat.occupied}
            >
              {seat.row}{seat.number}
            </button>
          ))}
        </div>
        <div className="flex justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Occupied</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
        <div className="space-y-2">
          <p>Movie: {movie.title}</p>
          <p>Time: {selectedTime || 'Not selected'}</p>
          <p>Seats: {selectedSeats.length}</p>
          <p className="text-xl font-bold">Total: ${(selectedSeats.length * movie.price).toFixed(2)}</p>
        </div>
        <button
          onClick={handleBooking}
          disabled={!selectedSeats.length || !selectedTime}
          className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 py-3 rounded font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  )
}

export default Booking