
package com.eventhub.security;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

public class OrganizationSecurityUtil {

    public static Long getCurrentOrganizationId() {

        Authentication authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        if (authentication == null ||
                !(authentication.getPrincipal()
                        instanceof AuthenticatedOrganization)) {

            throw new IllegalStateException(
                    "Organization is not authenticated"
            );
        }

        AuthenticatedOrganization organization =
                (AuthenticatedOrganization)
                        authentication.getPrincipal();

        return organization.organizationId();
    }

    public static String getCurrentOrganizationEmail() {

        Authentication authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        if (authentication == null ||
                !(authentication.getPrincipal()
                        instanceof AuthenticatedOrganization)) {

            throw new IllegalStateException(
                    "Organization is not authenticated"
            );
        }

        AuthenticatedOrganization organization =
                (AuthenticatedOrganization)
                        authentication.getPrincipal();

        return organization.email();
    }
}
