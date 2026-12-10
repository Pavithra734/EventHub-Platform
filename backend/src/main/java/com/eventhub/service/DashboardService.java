
package com.eventhub.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventhub.dto.DashboardResponse;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.ParticipantRepository;
import com.eventhub.security.OrganizationSecurityUtil;

@Service
public class DashboardService {

    private final EventRepository eventRepository;
    private final ParticipantRepository participantRepository;

    public DashboardService(
            EventRepository eventRepository,
            ParticipantRepository participantRepository) {

        this.eventRepository = eventRepository;
        this.participantRepository = participantRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboardStatistics() {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        long totalEvents =
                eventRepository.countByOrganization_Id(organizationId);

        long publishedEvents =
                eventRepository.countByOrganization_IdAndStatus(
                        organizationId, "PUBLISHED"
                );

        long draftEvents =
                eventRepository.countByOrganization_IdAndStatus(
                        organizationId, "DRAFT"
                );

        long totalRegistrations =
                participantRepository.countByEvent_Organization_Id(
                        organizationId
                );

        return new DashboardResponse(
                totalEvents,
                publishedEvents,
                draftEvents,
                totalRegistrations
        );
    }
}
