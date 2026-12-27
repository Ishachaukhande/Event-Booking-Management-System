
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Events() {

  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch Events and Categories
  useEffect(() => {

    const controller = new AbortController();

    const fetchData = async () => {

      try {

        setLoading(true);
        setError('');

        const [eventResponse, categoryResponse] = await Promise.all([

          fetch('http://localhost:8085/api/events', {
            headers: { Accept: 'application/json' },
            signal: controller.signal
          }),

          fetch('http://localhost:8085/api/event-categories', {
            headers: { Accept: 'application/json' },
            signal: controller.signal
          })

        ]);

        const eventData = await eventResponse.json().catch(() => null);
        const categoryData = await categoryResponse.json().catch(() => null);

        if (!eventResponse.ok) {
          throw new Error('Unable to load events.');
        }

        if (!categoryResponse.ok) {
          throw new Error('Unable to load event categories.');
        }

        if (!Array.isArray(eventData) || !Array.isArray(categoryData)) {
          throw new Error('Invalid response received from server.');
        }

        setEvents(eventData);
        setCategories(categoryData);

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load data.');
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    fetchData();

    return () => controller.abort();

  }, []);

  // Format Event Date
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

  // Format Ticket Price
  const formatPrice = (price) => {

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(Number(price) || 0);

  };

  // Get Active Upcoming Events
  const upcomingEvents = events.filter(event => {

    const eventDate = new Date(event.eventDate);

    return (
      event.status?.toUpperCase() === 'ACTIVE' &&
      !Number.isNaN(eventDate.getTime()) &&
      eventDate > new Date()
    );

  });

  // Search and Category Filtering
  const filteredEvents = upcomingEvents.filter(event => {

    const searchValue = searchTerm.toLowerCase();

    const matchesSearch =
      event.title?.toLowerCase().includes(searchValue) ||
      event.location?.toLowerCase().includes(searchValue);

    const matchesCategory =
      !selectedCategory ||
      String(event.category?.id) === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  // Handle Search
  const handleSearch = (event) => {

    event.preventDefault();

    setSearchTerm(searchInput.trim());

  };

  // Clear Filters
  const clearFilters = () => {

    setSearchInput('');
    setSearchTerm('');
    setSelectedCategory('');

  };

  return (

    <section className="events-page">

      {/* Page Heading */}
      <div className="events-heading">

        <p>EXPLORE EXPERIENCES</p>

        <h1>Discover Upcoming Events</h1>

        <span>
          Find events that inspire you and create unforgettable memories.
        </span>

      </div>

      {/* Search and Category Filter */}
      <form className="event-search" onSubmit={handleSearch}>

        <input
          type="text"
          placeholder="Search events by name or venue..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >

          <option value="">All Categories</option>

          {categories.map(category => (

            <option key={category.id} value={String(category.id)}>
              {category.name}
            </option>

          ))}

        </select>

        <button type="submit">
          Search
        </button>

      </form>

      {/* Clear Filters */}
      {(searchTerm || selectedCategory) && (

        <button
          type="button"
          className="clear-filter-btn"
          onClick={clearFilters}
        >
          Clear Filters
        </button>

      )}

      {/* Loading */}
      {loading && (

        <div className="empty-events">
          <h2>Loading Events...</h2>
          <p>Please wait while we find upcoming events.</p>
        </div>

      )}

      {/* Error */}
      {!loading && error && (

        <div className="empty-events" role="alert">
          <h2>Unable to Load Events</h2>
          <p>{error}</p>
        </div>

      )}

      {/* No Events */}
      {!loading && !error && filteredEvents.length === 0 && (

        <div className="empty-events">

          <h2>No Events Found</h2>

          <p>
            {upcomingEvents.length === 0
              ? 'No active upcoming events are currently available.'
              : 'No events match your search or selected category.'}
          </p>

          {(searchTerm || selectedCategory) && (

            <button
              type="button"
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              Clear Filters
            </button>

          )}

        </div>

      )}

      {/* Event Cards */}
      {!loading && !error && filteredEvents.length > 0 && (

        <div className="events-grid">

          {filteredEvents.map(event => (

            <div className="event-card" key={event.id}>

              <div className="event-card-content">

                <p className="event-category">
                  {event.category?.name || 'General'}
                </p>

                <h2>{event.title}</h2>

                <p className="event-description">
                  {event.description}
                </p>

                <div className="event-card-details">

                  <p>
                    <strong>Date:</strong>{' '}
                    {formatDate(event.eventDate)}
                  </p>

                  <p>
                    <strong>Location:</strong>{' '}
                    {event.location}
                  </p>

                  <p>
                    <strong>Ticket Price:</strong>{' '}
                    {formatPrice(event.ticketPrice)}
                  </p>

                  <p>
                    <strong>Available Tickets:</strong>{' '}
                    {event.availableSeats}
                  </p>

                </div>

                <Link
                  to={`/event-details?eventId=${event.id}`}
                  className="primary-btn"
                >
                  View Event Details
                </Link>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>

  );

}

export default Events;
