
import { useState } from 'react'
import Admin from './Admin'
import './App.css'

function App() {
  const [showAdmin, setShowAdmin] = useState(false)

  const [booking, setBooking] = useState({
    name: '',
    mobile: '',
    quantity: '',
    date: ''
  })

  const [message, setMessage] = useState('')

  function handleChange(e) {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newBooking = {
      ...booking,
      id: Date.now(),
     status: 'Pending',
price: 18,
paidAmount: 0
    }

    const oldBookings = JSON.parse(
      localStorage.getItem('naamBookings') || '[]'
    )

    oldBookings.push(newBooking)

    localStorage.setItem(
      'naamBookings',
      JSON.stringify(oldBookings)
    )

    setMessage(
      `Thank you ${booking.name}! Your booking for ${booking.quantity} Naan Ki Rotis has been received.`
    )

    setBooking({
      name: '',
      mobile: '',
      quantity: '',
      date: ''
    })
  }

  if (showAdmin) {
    return (
      <>
        <button
          onClick={() => setShowAdmin(false)}
          style={{ margin: '20px', padding: '10px 20px' }}
        >
          Back to Website
        </button>
        <Admin />
      </>
    )
  }

  return (
    <div className="website">
      <header className="navbar">
        <h2>HYDERABAD NAAN</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#process">Making</a>
          <a href="#booking">Booking</a>
          <a href="#admin" onClick={(e) => {
            e.preventDefault()
            setShowAdmin(true)
          }}>Admin</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">FRESH • HANDMADE • TRADITIONAL</p>
          <h1>Authentic Naan Ki Roti</h1>
          <p>
            Handmade with care and freshly cooked in a traditional bhatti.
            Taste the tradition of Hyderabad.
          </p>
          <a className="booking-btn" href="#booking">
            Book Your Roti
          </a>
        </div>

        <img src="/naam-roti.avif" alt="Hyderabad Naan Ki Roti" />
      </section>
      <section className="gallery">
        <h2>Our Special Naan Ki Roti</h2>
        <p>Freshly handmade with traditional taste.</p>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img src="/images/naam-roti.jpg" alt="Naan Ki Roti" />
            <h3>Fresh Naan Ki Roti</h3>
          </div>

          <div className="gallery-item">
            <img src="/images/handmade.jpg" alt="Handmade preparation" />
            <h3>Handmade Preparation</h3>
          </div>

          <div className="gallery-item">
            <img src="/images/bhatti.jpg" alt="Traditional bhatti" />
            <h3>Traditional Bhatti</h3>
          </div>
        </div>
      </section>
      <section className="about" id="about">
        <h2>Our Special Naan Ki Roti</h2>
        <p>
          Freshly prepared by hand, traditionally cooked in bhatti
          and served hot to our customers.
        </p>
      </section>

      <section className="process" id="process">
        <h2>Our Making Process</h2>
        <div className="process-grid">
          <div>01. Handmade Preparation</div>
          <div>02. Traditional Bhatti</div>
          <div>03. Fresh & Hot Serving</div>
        </div>
      </section>

      <section className="booking" id="booking">
        <h2>Book Your Naan Ki Roti</h2>
        <p>Fill in your details to place a demo booking.</p>

        <form className="booking-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            value={booking.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={booking.mobile}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a 10-digit mobile number"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Roti Quantity"
            min="1"
            value={booking.quantity}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={booking.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />

          <button type="submit" className="booking-btn">
            Submit Booking
          </button>
        </form>

        {message && <h3 className="success-message">{message}</h3>}
      </section>

      <footer>
        <p>© 2026 Hyderabad Naan | Fresh Handmade Naan Ki Roti</p>
      </footer>
    </div>
  )
}

export default App

