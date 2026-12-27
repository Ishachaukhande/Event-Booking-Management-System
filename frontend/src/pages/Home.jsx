import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch upcoming events
  useEffect(() => {
    const controller = new AbortController();

    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'http://localhost:8085/api/events',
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
            data?.message || 'Unable to load upcoming events.'
          );
        }

        if (!Array.isArray(data)) {
          throw new Error('Invalid events response received.');
        }

        setEvents(data);

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load events.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchEvents();

    return () => controller.abort();
  }, []);

  // Get active upcoming events
  const upcomingEvents = events
    .filter(event => {
      const eventDate = new Date(event.eventDate);

      return (
        event.status?.toUpperCase() === 'ACTIVE' &&
        !Number.isNaN(eventDate.getTime()) &&
        eventDate > new Date()
      );
    })
    .sort(
      (a, b) => new Date(a.eventDate) - new Date(b.eventDate)
    )
    .slice(0, 3);

  // Format date
  const formatDate = (dateValue) => {
    if (!dateValue) return 'Date unavailable';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Date unavailable';
    }

    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(price) || 0);
  };

  // Category visual style
  const getCategoryClass = (category) => {
    const name = category?.toLowerCase() || '';

    if (name.includes('music')) return 'music';
    if (name.includes('sport')) return 'sports';
    if (name.includes('conference')) return 'conference';
    if (name.includes('festival')) return 'festival';

    return 'general';
  };

  return (
    <>
      {/* Hero Section */}
      <section className="home">
        <div className="home-container">

          <div className="hero-content">

            <p className="hero-tag">
              DISCOVER • CONNECT • EXPERIENCE
            </p>

            <h1>
              Discover Events.
              <br />
              Create <span>Memories.</span>
            </h1>

            <p className="hero-description">
              Find exciting events, explore unforgettable experiences,
              and book your tickets effortlessly with EventEase.
            </p>

            <div className="hero-actions">
              <Link to="/events" className="primary-btn">
                Explore Events <span>→</span>
              </Link>

              <Link to="/about" className="secondary-btn">
                Learn More
              </Link>
            </div>

            <p className="hero-bottom-text">
              Your next unforgettable experience starts here.
            </p>

          </div>

          <div className="hero-visual">

            <div className="hero-collage">

              <div className="collage-image collage-large">
                <img
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85"
                  alt="Live music event"
                />
                <span>Music Events</span>
              </div>

              <div className="collage-image">
                <img
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=85"
                  alt="Professional conference"
                />
                <span>Conferences</span>
              </div>

              <div className="collage-image">
                <img
                  src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=85"
                  alt="Festival celebration"
                />
                <span>Festivals</span>
              </div>

              <div className="collage-image">
                <img
                  src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=85"
                  alt="Sports event"
                />
                <span>Sports Events</span>
              </div>

            </div>

            <div className="hero-floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Experience More</strong>
                <p>Discover something exciting.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Featured Upcoming Events */}
      <section className="featured-events-section">

        <div className="featured-events-container">

          <div className="featured-events-heading">

            <div>
              <p className="featured-tag">
                WHAT'S COMING UP
              </p>

              <h2>Featured Upcoming Events</h2>

              <p>
                Explore exciting experiences and find your next event.
              </p>
            </div>

            <Link to="/events" className="view-all-events">
              View All Events →
            </Link>

          </div>

          {/* Loading */}
          {loading && (
            <div className="featured-message">
              <p>Loading upcoming events...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="featured-message" role="alert">
              <h3>Unable to Load Events</h3>
              <p>{error}</p>
            </div>
          )}

          {/* No upcoming events */}
          {!loading && !error && upcomingEvents.length === 0 && (
            <div className="featured-message">
              <h3>No Upcoming Events</h3>
              <p>
                There are currently no active upcoming events.
                Please check again soon.
              </p>

              <Link to="/events" className="primary-btn">
                Explore Events →
              </Link>
            </div>
          )}

          {/* Event Cards */}
          {!loading && !error && upcomingEvents.length > 0 && (

            <div className="featured-events-grid">

              {upcomingEvents.map(event => (

                <article className="featured-event-card" key={event.id}>

                  <div
                    className={`featured-event-visual ${getCategoryClass(
                      event.category?.name
                    )}`}
                  >
                    <span className="featured-event-category">
                      {event.category?.name || 'General'}
                    </span>

                    <span className="featured-event-symbol">
                      ✦
                    </span>
                  </div>

                  <div className="featured-event-content">

                    <p className="featured-event-date">
                      <span>◷</span>
                      {formatDate(event.eventDate)}
                    </p>

                    <h3>{event.title}</h3>

                    <p className="featured-event-location">
                      <span>⌖</span>
                      {event.location || 'Location unavailable'}
                    </p>

                    <div className="featured-event-footer">

                      <div>
                        <span className="price-label">
                          Starting from
                        </span>

                        <strong>
                          {formatPrice(event.ticketPrice)}
                        </strong>
                      </div>

                      <Link
                        to={`/event-details?eventId=${event.id}`}
                        className="event-details-link"
                      >
                        View Details →
                      </Link>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          )}

        </div>

      </section>
    </>
  );
}

export default Home;