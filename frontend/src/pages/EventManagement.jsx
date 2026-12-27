
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

function EventManagement() {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deactivatingId, setDeactivatingId] = useState(null);

  // Fetch all events for Admin
  useEffect(() => {

    const controller = new AbortController();

    const fetchAllEvents = async () => {

      try {

        setLoading(true);
        setError('');

        const response = await fetch(
          'http://localhost:8085/api/events/admin/all',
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
            data?.message || 'Unable to load events.'
          );
        }

        if (!Array.isArray(data)) {
          throw new Error('Invalid event response received.');
        }

        setEvents(data);

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load events.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchAllEvents();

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

  // Deactivate Event
  const handleDeactivate = async (eventId) => {

    const confirmed = window.confirm(
      'Are you sure you want to deactivate this event?'
    );

    if (!confirmed) {
      return;
    }

    try {

      setDeactivatingId(eventId);
      setError('');
      setSuccess('');

      const response = await fetch(
        `http://localhost:8085/api/events/${eventId}`,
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
          data?.message || 'Unable to deactivate event.'
        );
      }

      // Update event status after successful deactivation
      setEvents(currentEvents =>
        currentEvents.map(event =>
          event.id === eventId
            ? { ...event, status: 'INACTIVE' }
            : event
        )
      );

      setSuccess('Event deactivated successfully.');

    } catch (err) {

      setError(
        err.message || 'Unable to deactivate event.'
      );

    } finally {

      setDeactivatingId(null);

    }
  };

  return (
    <section className="event-management-page">

      <div className="event-management-container">

        {/* Event Management Heading */}

        <div className="event-management-heading">

          <div className="event-management-heading-content">

            <p className="event-management-tag">ADMIN PANEL</p>

            <h1>Event Management</h1>

            <p>
              View, organize, and manage all events on EventEase.
            </p>

          </div>

          <Link to="/add-edit-event" className="primary-btn">
            + Add New Event
          </Link>

        </div>

        {/* Success Message */}

        {success && (
          <p className="event-management-success" role="status">
            {success}
          </p>
        )}

        {/* Error Message */}

        {error && (
          <p className="event-management-error" role="alert">
            {error}
          </p>
        )}

        {/* All Events Table */}

        <div className="event-management-table-wrapper">

          <h2>All Events</h2>

          {loading ? (

            <p>Loading events...</p>

          ) : !error && events.length === 0 ? (

            <p className="no-events">
              No events available yet. Add your first event.
            </p>

          ) : !error && (

            <div className="event-management-table-scroll">

              <table className="event-management-table">

                <thead>
                  <tr>
                    <th>Event Name</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Venue</th>
                    <th>Available Tickets</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {events.map(event => (

                    <tr key={event.id}>

                      <td>{event.title}</td>

                      <td>
                        {event.category?.name || 'General'}
                      </td>

                      <td>{formatDate(event.eventDate)}</td>

                      <td>{event.location}</td>

                      <td>{event.availableSeats}</td>

                      <td>
                        <span
                          className={`booking-status ${
                            event.status?.toLowerCase() || 'unknown'
                          }`}
                        >
                          {event.status}
                        </span>
                      </td>

                      <td>

                        <div className="event-management-actions">

                          <Link
                            to={`/add-edit-event?eventId=${event.id}`}
                            className="primary-btn"
                          >
                            Edit
                          </Link>

                          {event.status?.toUpperCase() === 'ACTIVE' && (

                            <button
                              type="button"
                              className="cancel-booking-btn"
                              onClick={() => handleDeactivate(event.id)}
                              disabled={deactivatingId === event.id}
                            >
                              {deactivatingId === event.id
                                ? 'Deactivating...'
                                : 'Deactivate'}
                            </button>

                          )}

                        </div>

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

export default EventManagement;
