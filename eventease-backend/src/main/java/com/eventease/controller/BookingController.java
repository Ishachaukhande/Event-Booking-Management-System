package com.eventease.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.eventease.dto.BookingRequest;
import com.eventease.dto.BookingResponse;
import com.eventease.entity.Booking;
import com.eventease.entity.User;
import com.eventease.service.BookingService;
import com.eventease.service.UserService;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;
    private final UserService userService;

    public BookingController(BookingService bookingService,
                             UserService userService) {
        this.bookingService = bookingService;
        this.userService = userService;
    }

    // Create Ticket Booking
    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(
            @RequestBody BookingRequest request,
            Authentication authentication) {

        User user = userService.getUserByEmail(
                authentication.getName());

        Booking booking = bookingService.createBooking(
                user.getId(),
                request.getEventId(),
                request.getTicketQuantity());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(convertToResponse(booking));
    }

    // Get Logged-in User's Bookings
    @GetMapping
    public ResponseEntity<List<BookingResponse>> getMyBookings(
            Authentication authentication) {

        User user = userService.getUserByEmail(
                authentication.getName());

        List<BookingResponse> bookings = bookingService
                .getBookingsByUser(user.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();

        return ResponseEntity.ok(bookings);
    }

    // Get Booking Details
    @GetMapping("/{bookingId}")
    public ResponseEntity<BookingResponse> getBookingById(
            @PathVariable Long bookingId,
            Authentication authentication) {

        User user = userService.getUserByEmail(
                authentication.getName());

        Booking booking = bookingService.getBookingById(bookingId);

        if (!booking.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(convertToResponse(booking));
    }

    // Cancel Booking
    @DeleteMapping("/{bookingId}")
    public ResponseEntity<BookingResponse> cancelBooking(
            @PathVariable Long bookingId,
            Authentication authentication) {

        User user = userService.getUserByEmail(
                authentication.getName());

        Booking booking = bookingService.cancelBooking(
                bookingId, user.getId());

        return ResponseEntity.ok(convertToResponse(booking));
    }
 // Get All Bookings (Admin Only)
    @GetMapping("/admin")
    public ResponseEntity<List<BookingResponse>> getAllBookings() {

        List<BookingResponse> bookings = bookingService
                .getAllBookings()
                .stream()
                .map(this::convertToResponse)
                .toList();

        return ResponseEntity.ok(bookings);
    }
    // Convert Booking Entity into Booking Response DTO
    private BookingResponse convertToResponse(Booking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getEvent().getId(),
                booking.getEvent().getTitle(),
                booking.getUser().getName(),
                booking.getTicketQuantity(),
                booking.getTotalAmount(),
                booking.getStatus(),
                booking.getBookingDate(),
                booking.getEvent().getEventDate()
        );
    }
}