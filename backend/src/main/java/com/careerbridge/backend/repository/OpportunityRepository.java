
package com.careerbridge.backend.repository;

import com.careerbridge.backend.entity.Opportunity;
import org.springframework.data.jpa.repository.JpaRepository;


public interface OpportunityRepository
        extends JpaRepository<Opportunity, Integer> {
}
