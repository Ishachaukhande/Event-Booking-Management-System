package com.eventease.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.eventease.dto.AdminDashboardResponse;
import com.eventease.dto.AdminDashboardResponse.EventBookingStatistics;
import com.eventease.entity.Booking;
import com.eventease.entity.Event;
import com.eventease.repository.BookingRepository;
import com.eventease.repository.EventRepository;
import com.eventease.repository.UserRepository;

@Service
public class AdminDashboardService {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;

    public AdminDashboardService(UserRepository userRepository,
                                 EventRepository eventRepository,
                                 BookingRepository bookingRepository) {

        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
    }

    // Get Admin Dashboard Statistics
    public AdminDashboardResponse getDashboardStatistics() {

        long totalUsers = userRepository.count();

        long totalEvents = eventRepository.count();

        long totalBookings = bookingRepository.count();

        long upcomingEvents =
                eventRepository.countByEventDateAfterAndStatus(
                        LocalDateTime.now(), "ACTIVE");

        long confirmedBookings =
                bookingRepository.countByStatus("CONFIRMED");

        long cancelledBookings =
                bookingRepository.countByStatus("CANCELLED");

        // Get all events and bookings
        List<Event> events = eventRepository.findAll();

        List<Booking> bookings = bookingRepository.findAll();

        // Count bookings for each event
        Map<Long, Long> bookingCounts = bookings.stream()
                .collect(Collectors.groupingBy(
                        booking -> booking.getEvent().getId(),
                        Collectors.counting()
                ));

        // Prepare event-wise booking statistics
        List<EventBookingStatistics> eventStatistics = events.stream()
                .map(event -> new EventBookingStatistics(
                        event.getId(),
                        event.getTitle(),
                        bookingCounts.getOrDefault(event.getId(), 0L)
                ))
                .toList();

        return new AdminDashboardResponse(
                totalUsers,
                totalEvents,
                totalBookings,
                upcomingEvents,
                confirmedBookings,
                cancelledBookings,
                eventStatistics
        );
    }
}