
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

function BookingHistory() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Format date and time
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

  // Fetch complete booking history of logged-in user
  useEffect(() => {

    const controller = new AbortController();

    const fetchBookingHistory = async () => {

      try {

        setLoading(true);
        setError('');

        const response = await fetch(
          'http://localhost:8085/api/bookings',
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
            data?.message || 'Unable to load booking history.'
          );
        }

        if (!Array.isArray(data)) {
          throw new Error('Invalid booking history response.');
        }

        setBookings(data);

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load booking history.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchBookingHistory();

    return () => controller.abort();

  }, []);

  return (
    <section className="booking-history-page">

      <div className="booking-history-container">

        {/* Page Heading */}
        <div className="booking-history-heading">

          <p className="booking-history-tag">
            YOUR BOOKING ACTIVITY
          </p>

          <h1>Booking History</h1>

          <p>
            Keep track of your past and current event bookings.
          </p>

        </div>

        {/* Loading */}
        {loading && (
          <div className="booking-history-card">
            <h2>Loading Booking History...</h2>
            <p>Please wait while we retrieve your records.</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="booking-history-card" role="alert">
            <h2>Unable to Load Booking History</h2>
            <p>{error}</p>
          </div>
        )}

        {/* Empty Booking History */}
        {!loading && !error && bookings.length === 0 && (
          <div className="booking-history-card">

            <div className="booking-history-icon">
              🎟️
            </div>

            <h2>No Booking History</h2>

            <p>
              Your booking history will appear here once
              you start booking events.
            </p>

            <Link to="/events" className="primary-btn">
              Browse Events
            </Link>

          </div>
        )}

        {/* Display Booking History */}
        {!loading && !error && bookings.length > 0 && (

          <div className="booking-history-list">

            {/* Records Heading */}
            <div className="booking-history-list-heading">

              <div>
                <h2>Your Records</h2>

                <p>
                  {bookings.length} booking
                  {bookings.length !== 1 ? 's' : ''} found
                </p>
              </div>

            </div>

            {/* Individual Booking Cards */}
            {bookings.map(booking => (

              <article
                className="booking-history-card"
                key={booking.bookingId}
              >

                {/* Booking Reference and Status */}
                <div className="booking-history-record-heading">

                  <div className="booking-history-reference">

                    <span className="booking-history-reference-icon">
                      🎟️
                    </span>

                    <div className="booking-history-reference-info">

                      <span>BOOKING REFERENCE</span>

                      <strong>
                        #{booking.bookingId}
                      </strong>

                    </div>

                  </div>

                  <span
                    className={`booking-status ${
                      booking.status?.toLowerCase() || 'unknown'
                    }`}
                  >
                    <span className="status-dot"></span>

                    {booking.status || 'Unknown'}

                  </span>

                </div>

                {/* Event Information */}
                <div className="booking-history-event">

                  <p className="booking-history-event-label">
                    EVENT RESERVATION
                  </p>

                  <h2>
                    {booking.eventTitle}
                  </h2>

                </div>

                {/* Booking Details */}
                <div className="booking-history-details">

                  <div>
                    <span>Event ID</span>
                    <strong>#{booking.eventId}</strong>
                  </div>

                  <div>
                    <span>Event Date</span>
                    <strong>
                      {formatDate(booking.eventDate)}
                    </strong>
                  </div>

                  <div>
                    <span>Booking Date</span>
                    <strong>
                      {formatDate(booking.bookingDate)}
                    </strong>
                  </div>

                  <div>
                    <span>Tickets</span>
                    <strong>
                      {booking.ticketQuantity}
                    </strong>
                  </div>

                  <div>
                    <span>Total Amount</span>

                    <strong className="booking-history-amount">
                      {formatAmount(booking.totalAmount)}
                    </strong>

                  </div>

                </div>

              </article>

            ))}

            {/* Explore Events Button */}
            <div className="booking-history-bottom">

              <Link
                to="/events"
                className="booking-history-explore-btn"
              >
                Explore More Events
                <span> →</span>
              </Link>

            </div>

          </div>

        )}

      </div>

    </section>
  );

}

export default BookingHistory;
