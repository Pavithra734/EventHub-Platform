
package com.eventhub.dto;

import java.time.LocalDateTime;

public class ParticipantResponse {

    private Long id;
    private Long eventId;
    private String eventTitle;
    private Long ticketCategoryId;
    private String ticketCategoryName;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String registrationStatus;
    private LocalDateTime registeredAt;

    public ParticipantResponse(
            Long id,
            Long eventId,
            String eventTitle,
            Long ticketCategoryId,
            String ticketCategoryName,
            String fullName,
            String email,
            String phoneNumber,
            String registrationStatus,
            LocalDateTime registeredAt) {

        this.id = id;
        this.eventId = eventId;
        this.eventTitle = eventTitle;
        this.ticketCategoryId = ticketCategoryId;
        this.ticketCategoryName = ticketCategoryName;
        this.fullName = fullName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.registrationStatus = registrationStatus;
        this.registeredAt = registeredAt;
    }

    public Long getId() {
        return id;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getEventTitle() {
        return eventTitle;
    }

    public Long getTicketCategoryId() {
        return ticketCategoryId;
    }

    public String getTicketCategoryName() {
        return ticketCategoryName;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getRegistrationStatus() {
        return registrationStatus;
    }

    public LocalDateTime getRegisteredAt() {
        return registeredAt;
    }
}
