
package com.eventhub.dto;

public class DashboardResponse {

    private long totalEvents;
    private long publishedEvents;
    private long draftEvents;
    private long totalRegistrations;

    public DashboardResponse(
            long totalEvents,
            long publishedEvents,
            long draftEvents,
            long totalRegistrations) {

        this.totalEvents = totalEvents;
        this.publishedEvents = publishedEvents;
        this.draftEvents = draftEvents;
        this.totalRegistrations = totalRegistrations;
    }

    public long getTotalEvents() {
        return totalEvents;
    }

    public long getPublishedEvents() {
        return publishedEvents;
    }

    public long getDraftEvents() {
        return draftEvents;
    }

    public long getTotalRegistrations() {
        return totalRegistrations;
    }
}
