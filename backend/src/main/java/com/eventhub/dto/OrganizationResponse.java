
package com.eventhub.dto;

import java.time.LocalDateTime;

public class OrganizationResponse {

    private Long id;
    private String organizationName;
    private String email;
    private String contactNumber;
    private LocalDateTime createdAt;

    public OrganizationResponse() {
    }

    public OrganizationResponse(Long id, String organizationName,
            String email, String contactNumber, LocalDateTime createdAt) {

        this.id = id;
        this.organizationName = organizationName;
        this.email = email;
        this.contactNumber = contactNumber;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getOrganizationName() {
        return organizationName;
    }

    public String getEmail() {
        return email;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
