
import { useEffect, useState } from 'react';
import {
  Link,
  useNavigate,
  useSearchParams
} from 'react-router-dom';

import { getAuthHeader } from '../services/authService';

function AddEditEvent() {

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const eventId = searchParams.get('eventId');
  const isEditMode = Boolean(eventId);

  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    location: '',
    eventDate: '',
    eventTime: '',
    ticketPrice: '',
    totalSeats: '',
    availableSeats: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Load Categories and Existing Event Details
  useEffect(() => {

    const controller = new AbortController();

    const loadFormData = async () => {

      try {

        setLoading(true);
        setError('');

        // Fetch Event Categories
        const categoryResponse = await fetch(
          'http://localhost:8085/api/event-categories',
          {
            method: 'GET',
            headers: {
              Accept: 'application/json'
            },
            signal: controller.signal
          }
        );

        const categoryData =
          await categoryResponse.json().catch(() => null);

        if (!categoryResponse.ok) {
          throw new Error(
            categoryData?.message ||
            'Unable to load event categories.'
          );
        }

        if (!Array.isArray(categoryData)) {
          throw new Error('Invalid category response received.');
        }

        setCategories(categoryData);

        // Load Existing Event Details in Edit Mode
        if (isEditMode) {

          if (!/^\d+$/.test(eventId)) {
            throw new Error('Invalid event ID.');
          }

          const eventResponse = await fetch(
            `http://localhost:8085/api/events/${eventId}`,
            {
              method: 'GET',
              headers: {
                Accept: 'application/json'
              },
              signal: controller.signal
            }
          );

          const eventData =
            await eventResponse.json().catch(() => null);

          // Diagnostic 1: Check Selected Event ID
          console.log('EDIT EVENT ID:', eventId);

          // Diagnostic 2: Check Backend Event Response
          console.log('EVENT DATA RECEIVED:', eventData);

          if (!eventResponse.ok) {
            throw new Error(
              eventData?.message ||
              'Unable to load event details.'
            );
          }

          if (!eventData || typeof eventData !== 'object') {
            throw new Error('Invalid event data received.');
          }

          const [datePart, timePart] =
            (eventData.eventDate || '').split('T');

          // Prepare Form Data
          const mappedFormData = {

            title: eventData.title || '',

            description: eventData.description || '',

            categoryId: eventData.category?.id
              ? String(eventData.category.id)
              : '',

            location: eventData.location || '',

            eventDate: datePart || '',

            eventTime: timePart
              ? timePart.substring(0, 5)
              : '',

            ticketPrice: eventData.ticketPrice ?? '',

            totalSeats: eventData.totalSeats ?? '',

            availableSeats:
              eventData.availableSeats ??
              eventData.totalSeats ??
              ''

          };

          // Diagnostic 3: Check Values Mapped to Form
          console.log(
            'EVENT FORM DATA MAPPED:',
            mappedFormData
          );

          // Update React Form State
          setFormData(mappedFormData);

        }

      } catch (err) {

        if (err.name !== 'AbortError') {
          console.error('EVENT FORM LOADING ERROR:', err);

          setError(
            err.message || 'Unable to load event form.'
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    loadFormData();

    return () => controller.abort();

  }, [eventId, isEditMode]);

  // Handle Input Changes
  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }));

  };

  // Handle Form Submission
  const handleSubmit = async (event) => {

    event.preventDefault();

    setError('');

    const ticketPrice = Number(formData.ticketPrice);
    const totalSeats = Number(formData.totalSeats);

    // Validate Ticket Price
    if (!Number.isFinite(ticketPrice) || ticketPrice < 0) {
      setError('Ticket price must be zero or greater.');
      return;
    }

    // Validate Total Seats
    if (!Number.isInteger(totalSeats) || totalSeats < 1) {
      setError('Total ticket capacity must be at least 1.');
      return;
    }

    // Validate Category
    if (!formData.categoryId) {
      setError('Please select an event category.');
      return;
    }

    // Validate Event Date and Time
    if (!formData.eventDate || !formData.eventTime) {
      setError('Please select event date and time.');
      return;
    }

    const eventDateTime =
      `${formData.eventDate}T${formData.eventTime}:00`;

    // Prepare Event Data
    const eventPayload = {

      title: formData.title.trim(),

      description: formData.description.trim(),

      location: formData.location.trim(),

      eventDate: eventDateTime,

      ticketPrice: ticketPrice,

      totalSeats: totalSeats,

      availableSeats: isEditMode
        ? Number(
            formData.availableSeats !== ''
              ? formData.availableSeats
              : totalSeats
          )
        : totalSeats,

      category: {
        id: Number(formData.categoryId)
      }

    };

    try {

      setSaving(true);

      console.log('EVENT UPDATE PAYLOAD:', eventPayload);

      // Create or Update Event
      const response = await fetch(
        isEditMode
          ? `http://localhost:8085/api/events/${eventId}`
          : 'http://localhost:8085/api/events',
        {
          method: isEditMode ? 'PUT' : 'POST',

          headers: {
            ...getAuthHeader(),
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },

          body: JSON.stringify(eventPayload)

        }
      );

      const data = await response.json().catch(() => null);

      console.log('EVENT SAVE RESPONSE:', data);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.detail ||
          `Unable to ${isEditMode ? 'update' : 'create'} event.`
        );
      }

      // Navigate after Successful Operation
      navigate('/event-management', {
        replace: true,
        state: {
          message: isEditMode
            ? 'Event updated successfully.'
            : 'Event created successfully.'
        }
      });

    } catch (err) {

      console.error('EVENT SAVE ERROR:', err);

      setError(
        err.message ||
        `Unable to ${isEditMode ? 'update' : 'create'} event.`
      );

    } finally {

      setSaving(false);

    }

  };

  return (

    <section className="add-edit-event-page">

      <div className="add-edit-event-container">

        {/* Page Heading */}
        {/* Page Heading */}
<div className="add-edit-event-heading">

  <div className="add-edit-event-heading-content">

    <p className="add-edit-event-tag">
      ADMIN PANEL
    </p>

    <h1>
      {isEditMode ? 'Edit Event' : 'Create New Event'}
    </h1>

    <p>
      {isEditMode
        ? 'Make changes to your event information and keep the details up to date.'
        : 'Fill in the event information below to publish a new event on EventEase.'}
    </p>

  </div>

  <Link
    to="/event-management"
    className="add-edit-event-back-link"
  >
    ← Back to Events
  </Link>

</div>

        {/* Loading */}
        {loading ? (

          <div className="add-edit-event-card">
            <p>Loading event form...</p>
          </div>

        ) : (

          <div className="add-edit-event-card">

            {/* Error Message */}
            {error && (
              <p className="event-form-error" role="alert">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit}>

              {/* Event Name */}
              <div className="event-form-group">

                <label htmlFor="eventName">
                  Event Name
                </label>

                <input
                  type="text"
                  id="eventName"
                  name="title"
                  placeholder="Enter event name"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Event Description */}
              <div className="event-form-group">

                <label htmlFor="description">
                  Event Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Enter event description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Category and Venue */}
              <div className="event-form-row">

                <div className="event-form-group">

                  <label htmlFor="category">
                    Category
                  </label>

                  <select
                    id="category"
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    required
                  >

                    <option value="" disabled>
                      Select category
                    </option>

                    {categories.map(category => (

                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name}
                      </option>

                    ))}

                  </select>

                </div>

                <div className="event-form-group">

                  <label htmlFor="venue">
                    Venue
                  </label>

                  <input
                    type="text"
                    id="venue"
                    name="location"
                    placeholder="Enter event venue"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              {/* Event Date and Time */}
              <div className="event-form-row">

                <div className="event-form-group">

                  <label htmlFor="eventDate">
                    Event Date
                  </label>

                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="event-form-group">

                  <label htmlFor="eventTime">
                    Event Time
                  </label>

                  <input
                    type="time"
                    id="eventTime"
                    name="eventTime"
                    value={formData.eventTime}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              {/* Ticket Price and Capacity */}
              <div className="event-form-row">

                <div className="event-form-group">

                  <label htmlFor="ticketPrice">
                    Ticket Price (₹)
                  </label>

                  <input
                    type="number"
                    id="ticketPrice"
                    name="ticketPrice"
                    min="0"
                    step="0.01"
                    placeholder="Enter ticket price"
                    value={formData.ticketPrice}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="event-form-group">

                  <label htmlFor="capacity">
                    Total Ticket Capacity
                  </label>

                  <input
                    type="number"
                    id="capacity"
                    name="totalSeats"
                    min="1"
                    step="1"
                    placeholder="Enter ticket capacity"
                    value={formData.totalSeats}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              {/* Form Actions */}
              <div className="event-form-actions">

                <button
                  type="submit"
                  className="event-submit-btn"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : isEditMode
                      ? 'Update Event'
                      : 'Save Event'}
                </button>

                <Link
                  to="/event-management"
                  className="event-cancel-btn"
                >
                  Cancel
                </Link>

              </div>

            </form>

          </div>

        )}

      </div>

    </section>

  );

}

export default AddEditEvent;
