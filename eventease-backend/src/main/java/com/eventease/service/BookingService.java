package com.eventease.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventease.entity.Booking;
import com.eventease.entity.Event;
import com.eventease.entity.User;
import com.eventease.repository.BookingRepository;
import com.eventease.repository.EventRepository;
import com.eventease.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository,
                          EventRepository eventRepository,
                          UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    // Create Booking
    @Transactional
    public Booking createBooking(Long userId, Long eventId,
                                 int ticketQuantity) {

        if (ticketQuantity <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Ticket quantity must be greater than zero.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new RuntimeException("Event not found."));

        if (!"ACTIVE".equalsIgnoreCase(event.getStatus())) {
        	throw new ResponseStatusException(
        	        HttpStatus.CONFLICT,
        	        "Cannot book tickets for an inactive event.");
        }

        if (event.getEventDate() == null
                || !event.getEventDate().isAfter(LocalDateTime.now())) {
        	throw new ResponseStatusException(
        	        HttpStatus.BAD_REQUEST,
        	        "Cannot book tickets for a past event.");
        }

        if (event.getAvailableSeats() < ticketQuantity) {
        	throw new ResponseStatusException(
        	        HttpStatus.BAD_REQUEST,
        	        "Not enough tickets available.");
        }

        double totalAmount =
                event.getTicketPrice() * ticketQuantity;

        event.setAvailableSeats(
                event.getAvailableSeats() - ticketQuantity);

        eventRepository.save(event);

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setEvent(event);
        booking.setTicketQuantity(ticketQuantity);
        booking.setTotalAmount(totalAmount);
        booking.setStatus("CONFIRMED");
        booking.setBookingDate(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    // Get All Bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Get Bookings By User
    public List<Booking> getBookingsByUser(Long userId) {

        if (!userRepository.existsById(userId)) {
            throw new RuntimeException("User not found.");
        }

        return bookingRepository.findByUserId(userId);
    }

    // Get Bookings By Event
    public List<Booking> getBookingsByEvent(Long eventId) {
        return bookingRepository.findByEventId(eventId);
    }

    // Get Booking By ID
    public Booking getBookingById(Long bookingId) {

        return bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found."));
    }

    // Cancel Booking
    @Transactional
    public Booking cancelBooking(Long bookingId, Long userId) {

        Booking booking = getBookingById(bookingId);

        if (!booking.getUser().getId().equals(userId)) {
            throw new IllegalStateException(
                    "You can cancel only your own bookings.");
        }

        if ("CANCELLED".equalsIgnoreCase(booking.getStatus())) {
        	throw new ResponseStatusException(
        	        HttpStatus.CONFLICT,
        	        "This booking is already cancelled.");
        }

        Event event = booking.getEvent();

        int restoredSeats = event.getAvailableSeats()
                + booking.getTicketQuantity();

        if (restoredSeats > event.getTotalSeats()) {
            throw new IllegalStateException(
                    "Ticket availability exceeds event capacity.");
        }

        event.setAvailableSeats(restoredSeats);
        booking.setStatus("CANCELLED");

        eventRepository.save(event);

        return bookingRepository.save(booking);
    }
}