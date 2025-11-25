function Footer() {
  return (
    <footer className="bg-slate-800 text-gray-400 p-8">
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
  )
}

export default Footer