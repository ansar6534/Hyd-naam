import { useState } from 'react'

function Admin() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(localStorage.getItem('naamBookings') || '[]')
  })

  function updateStatus(id, status) {
    const updated = bookings.map(item =>
      item.id === id ? { ...item, status } : item
    )
    setBookings(updated)
    localStorage.setItem('naamBookings', JSON.stringify(updated))
  }

  function updatePayment(id, value, totalAmount) {
    const amount = Math.max(0, Math.min(Number(value), totalAmount))

    const updated = bookings.map(item =>
      item.id === id ? { ...item, paidAmount: amount } : item
    )

    setBookings(updated)
    localStorage.setItem('naamBookings', JSON.stringify(updated))
  }

  function getTotal(item) {
    return Number(item.quantity) * Number(item.price || 18)
  }

  function getLocalDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const today = getLocalDate(new Date())
  const todayBookings = bookings.filter(item => item.date === today)

  const totalRotis = bookings.reduce(
    (sum, item) => sum + Number(item.quantity), 0
  )

  const todayRotis = todayBookings.reduce(
    (sum, item) => sum + Number(item.quantity), 0
  )

  const income = bookings
    .filter(item => item.status === 'Completed')
    .reduce((sum, item) => sum + getTotal(item), 0)

  const currentDate = new Date()
  const day = currentDate.getDay()
  const diff = day === 0 ? 6 : day - 1

  const monday = new Date(currentDate)
  monday.setDate(currentDate.getDate() - diff)
  monday.setHours(0, 0, 0, 0)

  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 7)

  function parseBookingDate(date) {
    const [year, month, day] = date.split('-').map(Number)
    return new Date(year, month - 1, day)
  }

  const weeklyBookings = bookings.filter(item => {
    const bookingDate = parseBookingDate(item.date)
    return bookingDate >= monday && bookingDate < sunday
  })

  const weeklyRotis = weeklyBookings.reduce(
    (sum, item) => sum + Number(item.quantity), 0
  )

  const weeklyIncome = weeklyBookings
    .filter(item => item.status === 'Completed')
    .reduce((sum, item) => sum + getTotal(item), 0)
  const customerAccounts = Object.values(
    bookings.reduce((accounts, item) => {
      const key = item.mobile

      if (!accounts[key]) {
        accounts[key] = {
          name: item.name,
          mobile: item.mobile,
          totalBookings: 0,
          totalRotis: 0,
          totalBill: 0,
          totalPaid: 0
        }
      }

      accounts[key].totalBookings += 1
      accounts[key].totalRotis += Number(item.quantity)
      accounts[key].totalBill += getTotal(item)
      accounts[key].totalPaid += Number(item.paidAmount || 0)

      return accounts
    }, {})
  )
  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>Hyderabad Naan - Admin Dashboard</h1>
      <p>Naam Ki Roti Booking Management</p>

      <h2>Daily Report</h2>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        margin: '30px 0'
      }}>
        <div className="admin-card">
          <h3>Today's Bookings</h3>
          <h2>{todayBookings.length}</h2>
        </div>
        <div className="admin-card">
          <h3>Today's Rotis</h3>
          <h2>{todayRotis}</h2>
        </div>
        <div className="admin-card">
          <h3>Total Bookings</h3>
          <h2>{bookings.length}</h2>
        </div>
        <div className="admin-card">
          <h3>Total Rotis</h3>
          <h2>{totalRotis}</h2>
        </div>
        <div className="admin-card">
          <h3>All-Time Completed Sales</h3>
          <h2>₹{income}</h2>
        </div>
      </div>

      <h2>Weekly Report (Monday - Sunday)</h2>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        margin: '30px 0'
      }}>
        <div className="admin-card">
          <h3>This Week's Bookings</h3>
          <h2>{weeklyBookings.length}</h2>
        </div>
        <div className="admin-card">
          <h3>This Week's Rotis</h3>
          <h2>{weeklyRotis}</h2>
        </div>
        <div className="admin-card">
          <h3>This Week's Completed Sales</h3>
          <h2>₹{weeklyIncome}</h2>
        </div>
      </div>
      <h2>Customer Account History</h2>

      {customerAccounts.length === 0 ? (
        <p>No customer accounts available.</p>
      ) : (
        <div style={{ overflowX: 'auto', marginBottom: '30px' }}>
          <table border="1" cellPadding="12" cellSpacing="0">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Total Bookings</th>
                <th>Total Rotis</th>
                <th>Total Bill</th>
                <th>Total Paid</th>
                <th>Pending Balance</th>
              </tr>
            </thead>

            <tbody>
              {customerAccounts.map(customer => (
                <tr key={customer.mobile}>
                  <td>{customer.name}</td>
                  <td>{customer.mobile}</td>
                  <td>{customer.totalBookings}</td>
                  <td>{customer.totalRotis}</td>
                  <td>₹{customer.totalBill}</td>
                  <td>₹{customer.totalPaid}</td>
                  <td>
                    ₹{Math.max(0, customer.totalBill - customer.totalPaid)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2>Customer Bookings & Payments</h2>

      {bookings.length === 0 ? (
        <p>No bookings available.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table border="1" cellPadding="12" cellSpacing="0">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Mobile</th>
                <th>Quantity</th>
                <th>Date</th>
                <th>Status</th>
                <th>Update Status</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Pending Balance</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map(item => {
                const totalAmount = getTotal(item)
                const paidAmount = Number(item.paidAmount || 0)

                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.mobile}</td>
                    <td>{item.quantity}</td>
                    <td>{item.date}</td>
                    <td>{item.status || 'Pending'}</td>

                    <td>
                      <select
                        value={item.status || 'Pending'}
                        onChange={e => updateStatus(item.id, e.target.value)}
                      >
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Completed</option>
                      </select>
                    </td>

                    <td>₹{totalAmount}</td>

                    <td>
                      <input
                        type="number"
                        min="0"
                        max={totalAmount}
                        value={paidAmount}
                        onChange={e =>
                          updatePayment(item.id, e.target.value, totalAmount)
                        }
                        style={{ width: '90px' }}
                      />
                    </td>

                    <td>₹{Math.max(0, totalAmount - paidAmount)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Admin
