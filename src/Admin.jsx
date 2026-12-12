
import { useEffect, useState } from 'react'

function Admin() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadBookings() {
    try {
      setLoading(true)
      setError('')

      const response = await fetch('/api/bookings')

      if (!response.ok) {
        throw new Error('Bookings load nahi ho sakin')
      }

      const data = await response.json()
      setBookings(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  const totalRotis = bookings.reduce(
    (sum, item) => sum + Number(item.quantity), 0
  )

  const customerAccounts = Object.values(
    bookings.reduce((accounts, item) => {
      const key = item.phone

      if (!accounts[key]) {
        accounts[key] = {
          name: item.customer_name,
          phone: item.phone,
          totalBookings: 0,
          totalRotis: 0
        }
      }

      accounts[key].totalBookings += 1
      accounts[key].totalRotis += Number(item.quantity)

      return accounts
    }, {})
  )

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <p>Hyderabad Naan - Booking Management</p>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <h2>{bookings.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Naan Ki Rotis</h3>
          <h2>{totalRotis}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Customers</h3>
          <h2>{customerAccounts.length}</h2>
        </div>
      </div>

      <div className="admin-section">
        <h2>Customer Accounts</h2>

        {loading ? (
          <p>Loading customers...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Mobile</th>
                  <th>Total Bookings</th>
                  <th>Total Rotis</th>
                </tr>
              </thead>
              <tbody>
                {customerAccounts.map(customer => (
                  <tr key={customer.phone}>
                    <td>{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.totalBookings}</td>
                    <td>{customer.totalRotis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="admin-section">
        <h2>All Customer Bookings</h2>

        <button onClick={loadBookings} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh Bookings'}
        </button>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer Name</th>
                  <th>Mobile</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(item => (
                  <tr key={item.booking_id}>
                    <td>{item.booking_id}</td>
                    <td>{item.customer_name}</td>
                    <td>{item.phone}</td>
                    <td>{item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin

