
import { useEffect, useState } from 'react';

import { getAuthHeader } from '../services/authService';

function BookingManagement() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all bookings for Admin
  useEffect(() => {

    const controller = new AbortController();

    const fetchAllBookings = async () => {

      try {

        setLoading(true);
        setError('');

        const response = await fetch(
          'http://localhost:8085/api/bookings/admin',
          {
            method: 'GET',
            headers: {
              ...getAuthHeader(),
              Accept: 'application/json'
            },
            signal: controller.signal
          }
        );

        const data = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.message || 'Unable to load booking records.'
          );
        }

        if (!Array.isArray(data)) {
          throw new Error('Invalid booking response received.');
        }

        setBookings(data);

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load booking records.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchAllBookings();

    return () => controller.abort();

  }, []);

  // Calculate booking statistics
  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    booking => booking.status?.toUpperCase() === 'CONFIRMED'
  ).length;

  const cancelledBookings = bookings.filter(
    booking => booking.status?.toUpperCase() === 'CANCELLED'
  ).length;

  // Format booking date
  const formatDate = (dateValue) => {

    if (!dateValue) {
      return 'Date not available';
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Date not available';
    }

    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  // Format amount in Indian Rupees
  const formatAmount = (amount) => {

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(Number(amount) || 0);
  };

  return (
    <section className="booking-management-page">

      <div className="booking-management-container">

        <div className="booking-management-heading">

          <p className="booking-management-tag">ADMIN PANEL</p>

          <h1>Booking Management</h1>

          <p>
            View and monitor all event bookings made by users.
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <p className="booking-management-error" role="alert">
            {error}
          </p>
        )}

        {/* Booking Summary */}
       
        {/* Booking Summary */}
        <div className="booking-management-summary">

          <div className="booking-management-stat">
            <div className="booking-management-stat-icon">📋</div>
            <h3>Total Bookings</h3>
            <h2>{loading ? '...' : totalBookings}</h2>
            <p>All bookings made by users</p>
          </div>

          <div className="booking-management-stat">
            <div className="booking-management-stat-icon">✅</div>
            <h3>Confirmed Bookings</h3>
            <h2>{loading ? '...' : confirmedBookings}</h2>
            <p>Successfully confirmed bookings</p>
          </div>

          <div className="booking-management-stat">
            <div className="booking-management-stat-icon">❌</div>
            <h3>Cancelled Bookings</h3>
            <h2>{loading ? '...' : cancelledBookings}</h2>
            <p>Bookings cancelled by users</p>
          </div>

        </div>


        {/* All Bookings Table */}
        <div className="booking-management-table-wrapper">

          <h2>All Bookings</h2>

          {loading ? (

            <p>Loading booking records...</p>

          ) : !error && bookings.length === 0 ? (

            <p className="no-bookings">
              No bookings available yet.
            </p>

          ) : !error && (

            <div className="booking-management-table-scroll">

              <table className="booking-management-table">

                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>User Name</th>
                    <th>Event Name</th>
                    <th>Tickets</th>
                    <th>Total Amount</th>
                    <th>Booking Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {bookings.map(booking => (

                    <tr key={booking.bookingId}>

                      <td>#{booking.bookingId}</td>

                      <td>{booking.userName || 'Not available'}</td>

                      <td>{booking.eventTitle}</td>

                      <td>{booking.ticketQuantity}</td>

                      <td>{formatAmount(booking.totalAmount)}</td>

                      <td>{formatDate(booking.bookingDate)}</td>

                      <td>
                        <span
                          className={`booking-status ${
                            booking.status?.toLowerCase() || 'unknown'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default BookingManagement;
