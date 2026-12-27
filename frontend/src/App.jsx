
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Events from './pages/Events';

import About from './pages/About';
import Contact from './pages/Contact';

import Login from './pages/Login';
import Register from './pages/Register';

import EventDetails from './pages/EventDetails';
import Booking from './pages/Booking';

import BookingConfirmation from './pages/BookingConfirmation';
import MyBookings from './pages/MyBookings';

import BookingHistory from './pages/BookingHistory';
import UserDashboard from './pages/UserDashboard';

import AdminDashboard from './pages/AdminDashboard';
import EventManagement from './pages/EventManagement';

import AddEditEvent from './pages/AddEditEvent';
import BookingManagement from './pages/BookingManagement';

import './App.css';

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/event-details" element={<EventDetails />} />

          {/* Protected User Routes */}
          <Route
            path="/booking"
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <Booking />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking-confirmation"
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <BookingConfirmation />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking-history"
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <BookingHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute allowedRoles={['USER']}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* Protected Admin Routes */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/event-management"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <EventManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-edit-event"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AddEditEvent />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking-management"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <BookingManagement />
              </ProtectedRoute>
            }
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
