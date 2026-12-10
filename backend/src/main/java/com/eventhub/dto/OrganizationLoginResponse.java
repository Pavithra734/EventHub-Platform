package com.eventhub.dto;

public class OrganizationLoginResponse {

    private Long id;
    private String organizationName;
    private String email;
    private String token;

    public OrganizationLoginResponse(
            Long id,
            String organizationName,
            String email,
            String token) {

        this.id = id;
        this.organizationName = organizationName;
        this.email = email;
        this.token = token;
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

    public String getToken() {
        return token;
    }
}