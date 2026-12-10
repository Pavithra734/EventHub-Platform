
package com.eventhub.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.eventhub.entity.EventPage;

@Repository
public interface EventPageRepository
        extends JpaRepository<EventPage, Long> {

    Optional<EventPage> findByEvent_IdAndEvent_Organization_Id(
            Long eventId,
            Long organizationId
    );
}
