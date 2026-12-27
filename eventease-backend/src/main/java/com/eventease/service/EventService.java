package com.eventease.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.eventease.entity.Event;
import com.eventease.entity.EventCategory;
import com.eventease.repository.EventRepository;
import com.eventease.repository.EventCategoryRepository;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final EventCategoryRepository categoryRepository;

    public EventService(EventRepository eventRepository,
                        EventCategoryRepository categoryRepository) {
        this.eventRepository = eventRepository;
        this.categoryRepository = categoryRepository;
    }

    // Create Event
    public Event createEvent(Event event) {

        if (event.getTotalSeats() < 0) {
            throw new IllegalArgumentException("Event capacity cannot be negative.");
        }

        if (event.getCategory() != null) {
            EventCategory category = categoryRepository.findById(
                    event.getCategory().getId())
                    .orElseThrow(() ->
                            new RuntimeException("Event category not found."));

            event.setCategory(category);
        }

        event.setAvailableSeats(event.getTotalSeats());
        event.setStatus("ACTIVE");

        return eventRepository.save(event);
    }

    // Get All Available Events
    public List<Event> getAllEvents() {
        return eventRepository.findByStatus("ACTIVE");
    }
 // Get All Events for Admin
    public List<Event> getAllEventsForAdmin() {
        return eventRepository.findAll();
    }

    // Get Event By ID
    public Event getEventById(Long id) {

        return eventRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Event not found."));
    }

    // Update Event
    public Event updateEvent(Long id, Event eventDetails) {

        Event existingEvent = getEventById(id);

        if (eventDetails.getTotalSeats() < 0) {
            throw new IllegalArgumentException("Event capacity cannot be negative.");
        }

        int bookedSeats = existingEvent.getTotalSeats()
                - existingEvent.getAvailableSeats();

        if (eventDetails.getTotalSeats() < bookedSeats) {
            throw new IllegalArgumentException(
                    "Capacity cannot be less than already booked tickets.");
        }

        existingEvent.setTitle(eventDetails.getTitle());
        existingEvent.setDescription(eventDetails.getDescription());
        existingEvent.setLocation(eventDetails.getLocation());
        existingEvent.setEventDate(eventDetails.getEventDate());
        existingEvent.setTicketPrice(eventDetails.getTicketPrice());
        existingEvent.setTotalSeats(eventDetails.getTotalSeats());

        existingEvent.setAvailableSeats(
                eventDetails.getTotalSeats() - bookedSeats);

        if (eventDetails.getCategory() != null) {

            EventCategory category = categoryRepository.findById(
                    eventDetails.getCategory().getId())
                    .orElseThrow(() ->
                            new RuntimeException("Event category not found."));

            existingEvent.setCategory(category);
        }

        return eventRepository.save(existingEvent);
    }

    // Delete / Deactivate Event
    public Event deactivateEvent(Long id) {

        Event event = getEventById(id);

        event.setStatus("INACTIVE");

        return eventRepository.save(event);
    }

    // Search Events By Name Or Venue
    public List<Event> searchEvents(String keyword) {

        return eventRepository
                .findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCase(
                        keyword, keyword)
                .stream()
                .filter(event -> "ACTIVE".equalsIgnoreCase(event.getStatus()))
                .toList();
    }

    // Filter Events By Category
    public List<Event> filterEventsByCategory(Long categoryId) {

        return eventRepository.findByCategory_Id(categoryId)
                .stream()
                .filter(event -> "ACTIVE".equalsIgnoreCase(event.getStatus()))
                .toList();
    }

    // Filter Events By Date
    public List<Event> filterEventsByDate(
            LocalDateTime startDate, LocalDateTime endDate) {

        if (startDate.isAfter(endDate)) {
            throw new IllegalArgumentException(
                    "Start date cannot be after end date.");
        }

        return eventRepository.findByEventDateBetween(startDate, endDate)
                .stream()
                .filter(event -> "ACTIVE".equalsIgnoreCase(event.getStatus()))
                .toList();
    }
}