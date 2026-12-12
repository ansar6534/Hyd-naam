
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

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('Submitting your booking...')

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customer_name: booking.name,
          phone: booking.mobile,
          quantity: Number(booking.quantity)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Booking failed')
      }

      setMessage(
        `Thank you ${booking.name}! Your booking for ${booking.quantity} Naan Ki Rotis has been received. Booking ID: ${data.booking.booking_id}`
      )

      setBooking({
        name: '',
        mobile: '',
        quantity: '',
        date: ''
      })
    } catch (error) {
      setMessage(error.message)
    }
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
          <a
            href="#admin"
            onClick={(e) => {
              e.preventDefault()
              setShowAdmin(true)
            }}
          >
            Admin
          </a>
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
          <a href="#booking" className="hero-button">
            Book Your Naan Ki Roti
          </a>
        </div>

        <img
          src="/images/naan-fresh-batch.webp"
          alt="Freshly prepared Naan Ki Roti"
          fetchPriority="high"
        />
      </section>

      <section className="about" id="about">
        <h2>About Hyderabad Naan</h2>
        <p>
          We prepare fresh, handmade Naan Ki Roti using traditional methods
          and cook it in a hot bhatti.
        </p>
      </section>

      <section className="process" id="process">
        <h2>Our Making Process</h2>
        <p className="section-description">
          Freshly prepared with care, quality ingredients and traditional methods.
        </p>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img
              src="/images/naan-stack-making.webp"
              alt="Handmade Naan Ki Roti preparation"
              loading="lazy"
            />
            <h3>Handmade with Care</h3>
          </div>

          <div className="gallery-item">
            <img
              src="/images/naan-closeup.webp"
              alt="Close-up of fresh Naan Ki Roti"
              loading="lazy"
            />
            <h3>Fresh Naan Ki Roti</h3>
          </div>

          <div className="gallery-item">
            <img
              src="/images/naan-basket.webp"
              alt="Fresh Naan Ki Roti in a basket"
              loading="lazy"
            />
            <h3>Made Fresh Every Day</h3>
          </div>
        </div>
      </section>

      <section className="booking" id="booking">
        <h2>Book Your Naan Ki Roti</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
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
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity of Rotis"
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
          />

          <button type="submit">Submit Booking</button>
        </form>

        {message && <p className="booking-message">{message}</p>}
      </section>

      <footer>
        <p>© Hyderabad Naan - Fresh Handmade Naan Ki Roti</p>
      </footer>
    </div>
  )
}

export default App

