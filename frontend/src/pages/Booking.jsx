
import { useEffect, useState } from 'react';
import {
  Link,
  useNavigate,
  useSearchParams
} from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

function Booking() {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const eventId = searchParams.get('eventId');

  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch selected event details
  useEffect(() => {

    const controller = new AbortController();

    const fetchEvent = async () => {

      if (!eventId || !/^\d+$/.test(eventId)) {
        setError('Invalid event ID. Please select an event.');
        setLoading(false);
        return;
      }

      try {

        setLoading(true);
        setError('');

        const response = await fetch(
          `http://localhost:8085/api/events/${eventId}`,
          {
            method: 'GET',
            headers: {
              Accept: 'application/json'
            },
            signal: controller.signal
          }
        );

        const data = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.message || 'Unable to load event details.'
          );
        }

        setEvent(data);

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load event details.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchEvent();

    return () => controller.abort();

  }, [eventId]);

  // Format event date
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

  // Format ticket price
  const formatPrice = (price) => {

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(Number(price) || 0);
  };

  const totalAmount = event
    ? Number(event.ticketPrice) * Number(quantity)
    : 0;

  // Check booking availability
  const eventDate = event?.eventDate
    ? new Date(event.eventDate)
    : null;

  const canBook = event &&
    event.status?.toUpperCase() === 'ACTIVE' &&
    eventDate &&
    !Number.isNaN(eventDate.getTime()) &&
    eventDate > new Date() &&
    Number(event.availableSeats) > 0;

  // Handle Booking Submission
  const handleSubmit = async (formEvent) => {

    formEvent.preventDefault();
    setError('');

    const ticketQuantity = Number(quantity);

    if (
      !Number.isInteger(ticketQuantity) ||
      ticketQuantity <= 0
    ) {
      setError('Ticket quantity must be greater than zero.');
      return;
    }

    if (ticketQuantity > Number(event.availableSeats)) {
      setError('Not enough tickets available.');
      return;
    }

    if (!canBook) {
      setError('Booking is currently unavailable for this event.');
      return;
    }

    try {

      setSubmitting(true);

      const response = await fetch(
        'http://localhost:8085/api/bookings',
        {
          method: 'POST',
          headers: {
            ...getAuthHeader(),
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            eventId: Number(eventId),
            ticketQuantity: ticketQuantity
          })
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          `Booking failed. Please try again. (HTTP ${response.status})`
        );
      }

      navigate('/booking-confirmation', {
        state: {
          booking: data,
          event: event
        }
      });

    } catch (err) {

      setError(
        err.message || 'Unable to complete your booking.'
      );

    } finally {

      setSubmitting(false);
    }
  };

  return (
    <section className="booking-page">

      <div className="booking-container">

        <Link to="/events" className="booking-back-link">
          ← Back to Events
        </Link>

        <div className="booking-card">

          <div className="booking-heading">
            <p className="booking-tag">RESERVE YOUR EXPERIENCE</p>
            <h1>Complete Your Booking</h1>
            <p className="booking-description">
              Choose your tickets and get ready for an unforgettable experience.
            </p>
          </div>

          {loading && (
            <div className="booking-message">
              <div className="booking-loader">🎟️</div>
              <h2>Loading Event Details...</h2>
              <p>Please wait while we retrieve event information.</p>
            </div>
          )}

          {!loading && error && !event && (
            <div className="booking-message" role="alert">
              <div className="booking-loader">!</div>
              <h2>Unable to Load Event</h2>
              <p className="booking-error">{error}</p>

              <Link to="/events" className="booking-button">
                Explore Events
              </Link>
            </div>
          )}

          {!loading && event && (

            <>

              <div className="booking-event-info">

                <div className="booking-event-heading">
                  <div>
                    <span className="booking-event-label">
                      SELECTED EVENT
                    </span>
                    <h2>{event.title}</h2>
                  </div>

                  <span className="booking-event-category">
                    {event.category?.name || 'General'}
                  </span>
                </div>

                <div className="booking-event-details">

                  <div className="booking-detail-item">
                    <span>📅</span>
                    <div>
                      <small>Event Date & Time</small>
                      <strong>{formatDate(event.eventDate)}</strong>
                    </div>
                  </div>

                  <div className="booking-detail-item">
                    <span>📍</span>
                    <div>
                      <small>Venue</small>
                      <strong>{event.location || 'Not specified'}</strong>
                    </div>
                  </div>

                  <div className="booking-detail-item">
                    <span>🎟️</span>
                    <div>
                      <small>Available Tickets</small>
                      <strong>{event.availableSeats}</strong>
                    </div>
                  </div>

                </div>

              </div>

              {canBook ? (

                <form onSubmit={handleSubmit} className="booking-form">

                  <div className="booking-form-heading">
                    <h2>Booking Summary</h2>
                    <p>Select how many tickets you need.</p>
                  </div>

                  <div className="booking-ticket-row">

                    <div className="booking-ticket-info">
                      <strong>Event Ticket</strong>
                      <span>{formatPrice(event.ticketPrice)} per ticket</span>
                    </div>

                    <div className="booking-quantity-control">
                      <label htmlFor="quantity">
                        Quantity
                      </label>

                      <input
                        type="number"
                        id="quantity"
                        min="1"
                        max={event.availableSeats}
                        value={quantity}
                        onChange={(formEvent) =>
                          setQuantity(formEvent.target.value)
                        }
                        required
                      />
                    </div>

                  </div>

                  <div className="booking-total">

                    <div>
                      <span>Total Amount</span>
                      <small>Based on selected tickets</small>
                    </div>

                    <strong>{formatPrice(totalAmount)}</strong>

                  </div>

                  {error && (
                    <p className="booking-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="booking-button"
                    disabled={submitting}
                  >
                    {submitting
                      ? 'Processing Booking...'
                      : 'Confirm Booking →'}
                  </button>

                  <p className="booking-note">
                    Please review your ticket quantity before confirming.
                  </p>

                </form>

              ) : (

                <div className="booking-unavailable">
                  Booking is currently unavailable for this event.
                </div>

              )}

            </>

          )}

        </div>

      </div>

    </section>
  );
}

export default Booking;
