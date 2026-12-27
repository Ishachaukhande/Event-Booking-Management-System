
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function EventDetails() {

  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch selected event from backend
  useEffect(() => {

    const controller = new AbortController();

    const fetchEventDetails = async () => {

      if (!eventId) {
        setError('Event ID is missing. Please select an event.');
        setLoading(false);
        return;
      }

      try {

        setLoading(true);
        setError('');
        setEvent(null);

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

    fetchEventDetails();

    return () => controller.abort();

  }, [eventId]);

  // Format Event Date
  const formatDate = (dateValue) => {

    if (!dateValue) return 'Date not available';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Date not available';
    }

    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Format Event Time
  const formatTime = (dateValue) => {

    if (!dateValue) return 'Time not available';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Time not available';
    }

    return date.toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Format Ticket Price
  const formatPrice = (price) => {

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(Number(price) || 0);
  };

  // Check whether booking is available
  const canBook = event &&
    event.status?.toUpperCase() === 'ACTIVE' &&
    Number(event.availableSeats) > 0 &&
    event.eventDate &&
    !Number.isNaN(new Date(event.eventDate).getTime()) &&
    new Date(event.eventDate) > new Date();

  return (
    <section className="event-details-page">

      <div className="event-details-container">

        <Link to="/events" className="event-details-back">
          ← Back to Events
        </Link>

        {loading && (
          <div className="event-details-message">
            <div className="event-details-loader">🎟️</div>
            <h2>Loading Event Details...</h2>
            <p>Please wait while we retrieve event information.</p>
          </div>
        )}

        {!loading && error && (
          <div className="event-details-message" role="alert">
            <div className="event-details-loader">!</div>
            <p className="event-details-tag">EVENT INFORMATION</p>
            <h2>Unable to Load Event</h2>
            <p>{error}</p>

            <Link to="/events" className="primary-btn">
              Explore Events
            </Link>
          </div>
        )}

        {!loading && !error && event && (

          <div className="event-details-card">

            <div className="event-details-header">
              <div>
                <p className="event-details-tag">DISCOVER YOUR NEXT EXPERIENCE</p>
                <span className="event-category-badge">
                  {event.category?.name || 'General'}
                </span>
              </div>

              <span className={`event-status-badge ${
                event.status?.toUpperCase() === 'ACTIVE'
                  ? 'active'
                  : 'inactive'
              }`}>
                {event.status}
              </span>
            </div>

            <div className="event-details-intro">
              <h1>{event.title}</h1>

              <p className="event-details-description">
                {event.description || 'No event description available.'}
              </p>
            </div>

            <div className="event-details-divider"></div>

            <div className="event-information-section">
              <h2>Event Information</h2>

              <div className="event-info">

                <div className="event-info-item">
                  <span className="event-info-icon">📅</span>
                  <div>
                    <span className="event-info-label">Event Date</span>
                    <strong>{formatDate(event.eventDate)}</strong>
                  </div>
                </div>

                <div className="event-info-item">
                  <span className="event-info-icon">🕒</span>
                  <div>
                    <span className="event-info-label">Event Time</span>
                    <strong>{formatTime(event.eventDate)}</strong>
                  </div>
                </div>

                <div className="event-info-item">
                  <span className="event-info-icon">📍</span>
                  <div>
                    <span className="event-info-label">Venue</span>
                    <strong>{event.location || 'Not specified'}</strong>
                  </div>
                </div>

                <div className="event-info-item">
                  <span className="event-info-icon">🎟️</span>
                  <div>
                    <span className="event-info-label">Available Tickets</span>
                    <strong>{event.availableSeats}</strong>
                  </div>
                </div>

              </div>
            </div>

            <div className="event-details-booking">

              <div className="event-ticket-price">
                <span>Ticket Price</span>
                <strong>{formatPrice(event.ticketPrice)}</strong>
                <small>Per ticket</small>
              </div>

              <div className="event-booking-action">

                {canBook ? (

                  <>
                    <Link
                      to={`/booking?eventId=${event.id}`}
                      className="primary-btn event-book-btn"
                    >
                      Book Tickets <span>→</span>
                    </Link>

                    <p>Secure your place at this event.</p>
                  </>

                ) : (

                  <p className="event-unavailable">
                    Booking is currently unavailable for this event.
                  </p>

                )}

              </div>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

export default EventDetails;
