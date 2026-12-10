
package com.eventhub.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.eventhub.entity.Participant;

@Repository
public interface ParticipantRepository
        extends JpaRepository<Participant, Long> {

    List<Participant> findAllByEvent_Id(Long eventId);

    Optional<Participant> findByIdAndEvent_Id(
            Long participantId,
            Long eventId
    );

    boolean existsByEvent_IdAndEmail(
            Long eventId,
            String email
    );

    long countByEvent_Organization_Id(Long organizationId);

    List<Participant> findAllByEvent_IdAndEvent_Organization_Id(
            Long eventId,
            Long organizationId
    );

    @Query("""
        SELECT p FROM Participant p
        WHERE p.event.id = :eventId
        AND p.event.organization.id = :organizationId
        AND (
            LOWER(p.fullName) LIKE LOWER(CONCAT('%', :keyword, '%'))
            OR LOWER(p.email) LIKE LOWER(CONCAT('%', :keyword, '%'))
        )
        """)
    List<Participant> searchParticipants(
            @Param("eventId") Long eventId,
            @Param("organizationId") Long organizationId,
            @Param("keyword") String keyword
    );

    List<Participant>
    findAllByEvent_IdAndEvent_Organization_IdAndTicketCategory_Id(
            Long eventId,
            Long organizationId,
            Long ticketCategoryId
    );

    // Find participant belonging to a specific organization and event
    Optional<Participant>
    findByIdAndEvent_IdAndEvent_Organization_Id(
            Long participantId,
            Long eventId,
            Long organizationId
    );
}
