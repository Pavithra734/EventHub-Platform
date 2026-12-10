
package com.eventhub.dto;

public class TicketCategoryResponse {

    private Long id;
    private Long eventId;
    private String categoryName;
    private Double price;
    private Integer totalCapacity;
    private Integer bookedSeats;
    private Integer availableSeats;

    public TicketCategoryResponse(
            Long id,
            Long eventId,
            String categoryName,
            Double price,
            Integer totalCapacity,
            Integer bookedSeats,
            Integer availableSeats) {

        this.id = id;
        this.eventId = eventId;
        this.categoryName = categoryName;
        this.price = price;
        this.totalCapacity = totalCapacity;
        this.bookedSeats = bookedSeats;
        this.availableSeats = availableSeats;
    }

    public Long getId() {
        return id;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public Double getPrice() {
        return price;
    }

    public Integer getTotalCapacity() {
        return totalCapacity;
    }

    public Integer getBookedSeats() {
        return bookedSeats;
    }

    public Integer getAvailableSeats() {
        return availableSeats;
    }
}
