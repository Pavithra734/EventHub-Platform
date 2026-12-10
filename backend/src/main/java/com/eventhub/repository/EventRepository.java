
package com.eventhub.repository;

import java.util.List;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.eventhub.entity.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Get all events belonging to one organization
    List<Event> findAllByOrganization_Id(Long organizationId);

    // Get one event only if it belongs to that organization
    Optional<Event> findByIdAndOrganization_Id(
            Long eventId,
            Long organizationId
    );
    

    long countByOrganization_Id(Long organizationId);

    long countByOrganization_IdAndStatus(
            Long organizationId,
            String status
    );
    boolean existsBySlug(String slug);

    Optional<Event> findBySlugAndStatus(String slug, String status);
 // Get all published events across every organization
    List<Event> findAllByStatusOrderByStartDateTimeAsc(String status);

}
