
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

function MyBookings() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelError, setCancelError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const formatDate = (dateValue) => {
    if (!dateValue) return 'Date not available';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Date not available';
    }

    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(Number(amount) || 0);
  };

  useEffect(() => {

    const controller = new AbortController();

    const fetchBookings = async () => {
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
            data?.message || 'Unable to load your bookings.'
          );
        }

        if (!Array.isArray(data)) {
          throw new Error('Invalid booking response received.');
        }

        setBookings(data);

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load your bookings.'
          );
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBookings();

    return () => controller.abort();

  }, []);

  const handleCancelBooking = async (bookingId) => {

    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    try {
      setCancellingId(bookingId);
      setCancelError('');

      const response = await fetch(
        `http://localhost:8085/api/bookings/${bookingId}`,
        {
          method: 'DELETE',
          headers: {
            ...getAuthHeader(),
            Accept: 'application/json'
          }
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || 'Unable to cancel this booking.'
        );
      }

      setBookings(currentBookings =>
        currentBookings.map(booking =>
          booking.bookingId === bookingId
            ? {
                ...booking,
                ...(data || {}),
                status: data?.status || 'CANCELLED'
              }
            : booking
        )
      );

    } catch (err) {
      setCancelError(
        err.message || 'Unable to cancel this booking.'
      );

    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="my-bookings-page">

      <div className="my-bookings-container">

        <div className="my-bookings-heading">
          <div>
            <p className="my-bookings-tag">
              YOUR EVENT ACTIVITY
            </p>

            <h1>My Bookings</h1>

            <p>
              All your event reservations, organised in one place.
            </p>
          </div>

          <Link to="/events" className="browse-events-btn">
            + Explore Events
          </Link>
        </div>

        {loading && (
          <div className="bookings-message">
            <h2>Loading your bookings...</h2>
            <p>Please wait while we retrieve your information.</p>
          </div>
        )}

        {!loading && error && (
          <div className="bookings-message" role="alert">
            <h2>Unable to Load Bookings</h2>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className="bookings-empty">
            <div className="bookings-empty-icon">🎟️</div>

            <h2>No Bookings Yet</h2>

            <p>
              You haven't booked any events yet.
              Discover an experience worth remembering.
            </p>

            <Link to="/events" className="primary-btn">
              Explore Events
            </Link>
          </div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className="bookings-content">

            <div className="bookings-list-heading">
              <div>
                <h2>Your Reservations</h2>
                <p>
                  {bookings.length} booking
                  {bookings.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>

            {cancelError && (
              <p className="booking-error" role="alert">
                {cancelError}
              </p>
            )}

            <div className="bookings-list">

              {bookings.map(booking => (

                <article
                  className="booking-card"
                  key={booking.bookingId}
                >

                  <div className="booking-card-top">

                    <div className="booking-reference">

                      <span className="booking-reference-icon">
                        🎟️
                      </span>

                      <div>
                        <span>BOOKING REFERENCE</span>
                        <strong>#{booking.bookingId}</strong>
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

                  <div className="booking-card-main">

                    <div className="booking-event-section">

                      <p className="booking-event-label">
                        EVENT RESERVATION
                      </p>

                      <h2>{booking.eventTitle}</h2>

                      <div className="booking-date-info">
                        <span>Event date</span>
                        <strong>
                          {formatDate(booking.eventDate)}
                        </strong>
                      </div>

                      <div className="booking-date-info">
                        <span>Booked on</span>
                        <strong>
                          {formatDate(booking.bookingDate)}
                        </strong>
                      </div>

                    </div>

                    <div className="booking-summary">

                      <p className="booking-summary-title">
                        BOOKING SUMMARY
                      </p>

                      <div className="booking-summary-row">
                        <span>Tickets</span>
                        <strong>{booking.ticketQuantity}</strong>
                      </div>

                      <div className="booking-summary-divider"></div>

                      <div className="booking-total-row">
                        <span>Total Amount</span>
                        <strong>
                          {formatAmount(booking.totalAmount)}
                        </strong>
                      </div>

                    </div>

                  </div>

                  <div className="booking-card-footer">

                    <span className="booking-footer-note">
                      EventEase Reservation
                    </span>

                    <div className="booking-card-actions">

                      {booking.status?.toUpperCase() === 'CONFIRMED' && (
                        <button
                          type="button"
                          className="cancel-booking-btn"
                          onClick={() =>
                            handleCancelBooking(booking.bookingId)
                          }
                          disabled={cancellingId === booking.bookingId}
                        >
                          {cancellingId === booking.bookingId
                            ? 'Cancelling...'
                            : 'Cancel Booking'}
                        </button>
                      )}

                      <Link
                        to="/booking-history"
                        className="booking-history-link"
                      >
                        View History →
                      </Link>

                    </div>

                  </div>

                </article>

              ))}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default MyBookings;
