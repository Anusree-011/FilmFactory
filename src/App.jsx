import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './assets/components/Navbar'
import Footer from './assets/components/Footer'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<><Navbar /><main className="flex-1 p-5"><Movies /></main><Footer /></>} />
          <Route path="/booking/:movieId" element={<><Navbar /><main className="flex-1 p-5"><Booking /></main><Footer /></>} />
          <Route path="/confirmation" element={<><Navbar /><main className="flex-1 p-5"><Confirmation /></main><Footer /></>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App