package com.eventease.dto;

public class BookingRequest {

    private Long eventId;

    private int ticketQuantity;

    public BookingRequest() {
    }

    public BookingRequest(Long eventId, int ticketQuantity) {
        this.eventId = eventId;
        this.ticketQuantity = ticketQuantity;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public int getTicketQuantity() {
        return ticketQuantity;
    }

    public void setTicketQuantity(int ticketQuantity) {
        this.ticketQuantity = ticketQuantity;
    }
}