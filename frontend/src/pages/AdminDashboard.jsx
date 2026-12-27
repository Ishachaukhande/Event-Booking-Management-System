
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

const initialStats = {
  totalUsers: 0,
  totalEvents: 0,
  totalBookings: 0,
  upcomingEvents: 0,
  confirmedBookings: 0,
  cancelledBookings: 0,
  eventWiseBookingStatistics: []
};

function AdminDashboard() {

  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch Admin Dashboard Statistics
  useEffect(() => {

    const controller = new AbortController();

    const fetchDashboardStats = async () => {

      try {

        setLoading(true);
        setError('');

        const response = await fetch(
          'http://localhost:8085/api/admin/dashboard',
          {
            method: 'GET',
            headers: {
              ...getAuthHeader(),
              Accept: 'application/json'
            },
            signal: controller.signal
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
            `Failed to load dashboard. Status: ${response.status}`
          );
        }

        setStats({
          ...initialStats,
          ...data,
          eventWiseBookingStatistics:
            Array.isArray(data.eventWiseBookingStatistics)
              ? data.eventWiseBookingStatistics
              : []
        });

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load dashboard statistics.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchDashboardStats();

    return () => controller.abort();

  }, []);

  return (
    <section className="admin-dashboard-page">

      <div className="admin-dashboard-container">

        {/* Dashboard Heading */}
        <div className="admin-dashboard-heading">

          <p className="admin-dashboard-tag">
            ADMIN PANEL
          </p>

          <h1>Admin Dashboard</h1>

          <p>
            Monitor events, users, bookings, and platform activity.
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <p role="alert" className="admin-dashboard-error">
            {error}
          </p>
        )}

        {/* Dashboard Summary Cards */}
        <div className="admin-summary">

          <div className="admin-summary-card">

            <div className="admin-summary-icon">👥</div>

            <h3>Total Users</h3>

            <h2>{loading ? '...' : stats.totalUsers}</h2>

            <p>Registered platform users</p>

          </div>

          <div className="admin-summary-card">

            <div className="admin-summary-icon">🎟️</div>

            <h3>Total Events</h3>

            <h2>{loading ? '...' : stats.totalEvents}</h2>

            <p>Events available on the platform</p>

          </div>

          <div className="admin-summary-card">

            <div className="admin-summary-icon">📋</div>

            <h3>Total Bookings</h3>

            <h2>{loading ? '...' : stats.totalBookings}</h2>

            <p>Bookings made by users</p>

          </div>

          <div className="admin-summary-card">

            <div className="admin-summary-icon">📅</div>

            <h3>Upcoming Events</h3>

            <h2>{loading ? '...' : stats.upcomingEvents}</h2>

            <p>Upcoming platform events</p>

          </div>

          <div className="admin-summary-card">

            <div className="admin-summary-icon">✅</div>

            <h3>Confirmed Bookings</h3>

            <h2>{loading ? '...' : stats.confirmedBookings}</h2>

            <p>Successfully confirmed bookings</p>

          </div>

          <div className="admin-summary-card">

            <div className="admin-summary-icon">❌</div>

            <h3>Cancelled Bookings</h3>

            <h2>{loading ? '...' : stats.cancelledBookings}</h2>

            <p>Bookings cancelled by users</p>

          </div>

        </div>

        {/* Event-wise Booking Statistics */}
        <div className="admin-event-statistics-section">

          <h2>Event-wise Booking Statistics</h2>

          {loading ? (

            <p>Loading event statistics...</p>

          ) : stats.eventWiseBookingStatistics.length > 0 ? (

            <div className="admin-event-statistics">

              <table>

                <thead>
                  <tr>
                    <th>Event ID</th>
                    <th>Event Title</th>
                    <th>Total Bookings</th>
                  </tr>
                </thead>

                <tbody>

                  {stats.eventWiseBookingStatistics.map((event) => (

                    <tr key={event.eventId}>
                      <td>{event.eventId}</td>
                      <td>{event.eventTitle}</td>
                      <td>{event.totalBookings}</td>
                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          ) : (

            <p>No event booking statistics available.</p>

          )}

        </div>

        {/* Management Section */}
        <div className="admin-quick-actions">

          <h2>Management</h2>

          <div className="admin-action-grid">

            <Link
              to="/event-management"
              className="admin-action-card"
            >
              <div className="admin-action-icon">🎟️</div>

              <h3>Event Management</h3>

              <p>Add, update, and manage events.</p>

              <span className="admin-action-arrow">
                Manage Events →
              </span>
            </Link>

            <Link
              to="/booking-management"
              className="admin-action-card"
            >
              <div className="admin-action-icon">📋</div>

              <h3>Booking Management</h3>

              <p>View and manage user bookings.</p>

              <span className="admin-action-arrow">
                Manage Bookings →
              </span>
            </Link>

            <Link
              to="/events"
              className="admin-action-card"
            >
              <div className="admin-action-icon">🌐</div>

              <h3>View Events</h3>

              <p>Explore all available events.</p>

              <span className="admin-action-arrow">
                Explore Events →
              </span>
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AdminDashboard;
