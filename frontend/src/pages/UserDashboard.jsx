
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

const initialStats = {
  totalBookings: 0,
  upcomingEvents: 0,
  cancelledBookings: 0
};

function UserDashboard() {

  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch logged-in user's bookings
  useEffect(() => {

    const controller = new AbortController();

    const fetchUserBookings = async () => {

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

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || 'Unable to load your bookings.'
          );
        }

        if (!Array.isArray(data)) {
          throw new Error('Invalid booking response received.');
        }

        const now = new Date();

        const totalBookings = data.length;

        const cancelledBookings = data.filter(
          booking =>
            booking.status?.toUpperCase() === 'CANCELLED'
        ).length;

        const upcomingEvents = data.filter(booking => {

          const isConfirmed =
            booking.status?.toUpperCase() === 'CONFIRMED';

          const eventDate = booking.eventDate
            ? new Date(booking.eventDate)
            : null;

          return (
            isConfirmed &&
            eventDate &&
            !Number.isNaN(eventDate.getTime()) &&
            eventDate > now
          );

        }).length;

        setStats({
          totalBookings,
          upcomingEvents,
          cancelledBookings
        });

      } catch (err) {

        if (err.name !== 'AbortError') {
          setError(
            err.message || 'Unable to load dashboard information.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchUserBookings();

    return () => controller.abort();

  }, []);

  return (
    <section className="user-dashboard-page">

      <div className="user-dashboard-container">

        {/* Dashboard Heading */}
        <div className="user-dashboard-heading">

          <p className="dashboard-tag">
            USER DASHBOARD
          </p>

          <h1>Welcome to Your Dashboard</h1>

          <p>
            Manage your account and keep track of your event bookings.
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <p className="dashboard-error" role="alert">
            {error}
          </p>
        )}

        {/* Dashboard Statistics */}
        <div className="dashboard-summary">

          <div className="dashboard-card">

            <div className="dashboard-card-icon">
              🎟️
            </div>

            <h3>Total Bookings</h3>

            <h2>{loading ? '...' : stats.totalBookings}</h2>

            <p>Your total event bookings</p>

          </div>

          <div className="dashboard-card">

            <div className="dashboard-card-icon">
              📅
            </div>

            <h3>Upcoming Events</h3>

            <h2>{loading ? '...' : stats.upcomingEvents}</h2>

            <p>Your upcoming booked events</p>

          </div>

          <div className="dashboard-card">

            <div className="dashboard-card-icon">
              ✕
            </div>

            <h3>Cancelled Bookings</h3>

            <h2>{loading ? '...' : stats.cancelledBookings}</h2>

            <p>Your cancelled bookings</p>

          </div>

        </div>

        {/* Quick Actions */}
        <div className="dashboard-actions">

          <h2>Quick Actions</h2>

          <div className="dashboard-links">

            {/* Explore Events */}
            <Link to="/events" className="dashboard-link">

              <div className="dashboard-action-icon">
                🌍
              </div>

              <h3>Explore Events</h3>

              <p>
                Discover and book upcoming events.
              </p>

              <span className="dashboard-action-arrow">
                Explore Events →
              </span>

            </Link>

            {/* My Bookings */}
            <Link to="/my-bookings" className="dashboard-link">

              <div className="dashboard-action-icon">
                🎫
              </div>

              <h3>My Bookings</h3>

              <p>
                View and manage your bookings.
              </p>

              <span className="dashboard-action-arrow">
                View Bookings →
              </span>

            </Link>

            {/* Booking History */}
            <Link to="/booking-history" className="dashboard-link">

              <div className="dashboard-action-icon">
                📋
              </div>

              <h3>Booking History</h3>

              <p>
                Review your previous bookings.
              </p>

              <span className="dashboard-action-arrow">
                View History →
              </span>

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default UserDashboard;
