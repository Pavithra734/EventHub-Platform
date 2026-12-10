package com.eventhub.dto;

import java.time.LocalDateTime;

public class ParticipantListResponse {

    private Long id;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String ticketCategoryName;
    private String registrationStatus;
    private LocalDateTime registeredAt;

    public ParticipantListResponse(
            Long id,
            String fullName,
            String email,
            String phoneNumber,
            String ticketCategoryName,
            String registrationStatus,
            LocalDateTime registeredAt) {

        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.ticketCategoryName = ticketCategoryName;
        this.registrationStatus = registrationStatus;
        this.registeredAt = registeredAt;
    }

    public Long getId() {
        return id;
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

    public String getTicketCategoryName() {
        return ticketCategoryName;
    }

    public String getRegistrationStatus() {
        return registrationStatus;
    }

    public LocalDateTime getRegisteredAt() {
        return registeredAt;
    }
}