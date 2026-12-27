
import { Link, useLocation } from 'react-router-dom';

function BookingConfirmation() {

  const location = useLocation();

  // Retrieve booking information passed from Booking.jsx
  const state = location.state || {};

  const booking = state.booking;
  const event = state.event;

  // Format booking date
  const formatDate = (dateValue) => {

    if (!dateValue) {
      return 'Not available';
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Not available';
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

  // Handle direct access without booking information
  if (!booking) {

    return (
      <section className="confirmation-page">
        <div className="confirmation-card unavailable-card">

          <div className="confirmation-icon unavailable-icon">
            !
          </div>

          <p className="confirmation-tag">
            BOOKING CONFIRMATION
          </p>

          <h1>Booking Information Unavailable</h1>

          <p className="confirmation-message">
            Please visit My Bookings to view your booking details.
          </p>

          <Link to="/my-bookings" className="primary-btn">
            View My Bookings →
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="confirmation-page">

      <div className="confirmation-card">

        <div className="confirmation-success">

          <div className="confirmation-icon">
            ✓
          </div>

          <p className="confirmation-tag">
            BOOKING CONFIRMATION
          </p>

          <h1>Booking Confirmed!</h1>

          <p className="confirmation-message">
            Your booking has been successfully submitted.
            Thank you for choosing EventEase.
          </p>

        </div>

        <div className="confirmation-reference">

          <span>BOOKING REFERENCE</span>

          <strong>#{booking.bookingId}</strong>

        </div>

        <div className="confirmation-details">

          <h2>Booking Details</h2>

          <div className="confirmation-detail-row">
            <span>Event Name</span>
            <strong>
              {booking.eventTitle || event?.title || 'Not available'}
            </strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Event Date</span>
            <strong>
              {formatDate(booking.eventDate || event?.eventDate)}
            </strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Tickets</span>
            <strong>{booking.ticketQuantity}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Booking Date</span>
            <strong>{formatDate(booking.bookingDate)}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span>Total Amount</span>
            <strong className="confirmation-amount">
              {formatAmount(booking.totalAmount)}
            </strong>
          </div>

          <div className="confirmation-detail-row confirmation-status-row">
            <span>Booking Status</span>
            <strong className="confirmation-status">
              {booking.status}
            </strong>
          </div>

        </div>

        <div className="confirmation-actions">

          <Link to="/my-bookings" className="primary-btn">
            View My Bookings →
          </Link>

          <Link to="/events" className="confirmation-back">
            Explore More Events
          </Link>

        </div>

      </div>

    </section>
  );
}

export default BookingConfirmation;
