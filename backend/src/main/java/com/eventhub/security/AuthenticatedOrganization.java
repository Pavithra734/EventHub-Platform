
package com.eventhub.security;

public record AuthenticatedOrganization(
        Long organizationId,
        String email) {
}
