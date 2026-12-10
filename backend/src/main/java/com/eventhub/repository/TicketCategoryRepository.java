
package com.eventhub.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import jakarta.persistence.LockModeType;

import com.eventhub.entity.TicketCategory;

@Repository
public interface TicketCategoryRepository
        extends JpaRepository<TicketCategory, Long> {

    List<TicketCategory> findAllByEvent_Id(Long eventId);

    Optional<TicketCategory> findByIdAndEvent_IdAndEvent_Organization_Id(
            Long categoryId,
            Long eventId,
            Long organizationId
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @org.springframework.data.jpa.repository.Query(
            "SELECT t FROM TicketCategory t WHERE t.id = :categoryId AND t.event.id = :eventId"
    )
    Optional<TicketCategory> findByIdAndEventIdForUpdate(
            @Param("categoryId") Long categoryId,
            @Param("eventId") Long eventId
    );
}
