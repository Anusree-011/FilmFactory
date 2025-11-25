import { useLocation, Link } from 'react-router-dom'

function Confirmation() {
  const location = useLocation()
  const booking = location.state

  if (!booking) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">No Booking Found</h1>
        <Link to="/" className="bg-orange-500 px-6 py-3 rounded hover:bg-orange-600 transition-colors">
          Go Home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="bg-green-600 text-white p-4 rounded-lg mb-6">
        <h1 className="text-3xl font-bold mb-2">🎉 Booking Confirmed!</h1>
        <p>Your tickets have been successfully booked</p>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg mb-6">
        <h2 className="text-2xl font-bold mb-4">Booking Details</h2>
        <div className="space-y-3 text-left">
          <div className="flex justify-between">
            <span>Movie:</span>
            <span className="font-bold">{booking.movie}</span>
          </div>
          <div className="flex justify-between">
            <span>Showtime:</span>
            <span className="font-bold">{booking.time}</span>
          </div>
          <div className="flex justify-between">
            <span>Seats:</span>
            <span className="font-bold">{booking.seats}</span>
          </div>
          <div className="flex justify-between border-t pt-3">
            <span className="text-xl">Total Paid:</span>
            <span className="text-xl font-bold text-green-400">${booking.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg mb-6">
        <p className="text-sm text-gray-400">
          Please arrive 15 minutes before showtime. Show this confirmation at the theater.
        </p>
      </div>

      <div className="flex gap-4 justify-center">
        <Link to="/movies" className="bg-orange-500 px-6 py-3 rounded hover:bg-orange-600 transition-colors">
          Book More Tickets
        </Link>
        <Link to="/" className="bg-gray-700 px-6 py-3 rounded hover:bg-gray-600 transition-colors">
          Go Home
        </Link>
      </div>
    </div>
  )
}

export default Confirmation