
package com.eventhub.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.security.OrganizationSecurityUtil;

@RestController
@RequestMapping("/api/organizations")
public class TestAuthController {

    @GetMapping("/profile")
    public String getOrganizationProfile() {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        String email =
                OrganizationSecurityUtil.getCurrentOrganizationEmail();

        return "Authenticated Organization ID: "
                + organizationId
                + ", Email: "
                + email;
    }
}
