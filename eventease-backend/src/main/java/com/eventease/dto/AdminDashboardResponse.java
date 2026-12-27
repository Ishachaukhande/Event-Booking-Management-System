package com.eventease.dto;

import java.util.List;

public class AdminDashboardResponse {

    private long totalUsers;

    private long totalEvents;

    private long totalBookings;

    private long upcomingEvents;

    private long confirmedBookings;

    private long cancelledBookings;

    private List<EventBookingStatistics> eventWiseBookingStatistics;

    public AdminDashboardResponse() {
    }

    public AdminDashboardResponse(long totalUsers, long totalEvents,
            long totalBookings, long upcomingEvents,
            long confirmedBookings, long cancelledBookings,
            List<EventBookingStatistics> eventWiseBookingStatistics) {

        this.totalUsers = totalUsers;
        this.totalEvents = totalEvents;
        this.totalBookings = totalBookings;
        this.upcomingEvents = upcomingEvents;
        this.confirmedBookings = confirmedBookings;
        this.cancelledBookings = cancelledBookings;
        this.eventWiseBookingStatistics = eventWiseBookingStatistics;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getTotalEvents() {
        return totalEvents;
    }

    public void setTotalEvents(long totalEvents) {
        this.totalEvents = totalEvents;
    }

    public long getTotalBookings() {
        return totalBookings;
    }

    public void setTotalBookings(long totalBookings) {
        this.totalBookings = totalBookings;
    }

    public long getUpcomingEvents() {
        return upcomingEvents;
    }

    public void setUpcomingEvents(long upcomingEvents) {
        this.upcomingEvents = upcomingEvents;
    }

    public long getConfirmedBookings() {
        return confirmedBookings;
    }

    public void setConfirmedBookings(long confirmedBookings) {
        this.confirmedBookings = confirmedBookings;
    }

    public long getCancelledBookings() {
        return cancelledBookings;
    }

    public void setCancelledBookings(long cancelledBookings) {
        this.cancelledBookings = cancelledBookings;
    }

    public List<EventBookingStatistics> getEventWiseBookingStatistics() {
        return eventWiseBookingStatistics;
    }

    public void setEventWiseBookingStatistics(
            List<EventBookingStatistics> eventWiseBookingStatistics) {
        this.eventWiseBookingStatistics = eventWiseBookingStatistics;
    }

    public static class EventBookingStatistics {

        private Long eventId;

        private String eventTitle;

        private long totalBookings;

        public EventBookingStatistics() {
        }

        public EventBookingStatistics(Long eventId, String eventTitle,
                                      long totalBookings) {
            this.eventId = eventId;
            this.eventTitle = eventTitle;
            this.totalBookings = totalBookings;
        }

        public Long getEventId() {
            return eventId;
        }

        public void setEventId(Long eventId) {
            this.eventId = eventId;
        }

        public String getEventTitle() {
            return eventTitle;
        }

        public void setEventTitle(String eventTitle) {
            this.eventTitle = eventTitle;
        }

        public long getTotalBookings() {
            return totalBookings;
        }

        public void setTotalBookings(long totalBookings) {
            this.totalBookings = totalBookings;
        }
    }
}