
package com.careerbridge.backend.controller;

import com.careerbridge.backend.dto.OpportunityResponse;
import com.careerbridge.backend.repository.OpportunityRepository;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Arrays;

@RestController
@RequestMapping("/api/opportunities")
@CrossOrigin(origins = "http://localhost:5173")
public class OpportunityController {

    private final OpportunityRepository opportunityRepository;

    public OpportunityController(
            OpportunityRepository opportunityRepository) {
        this.opportunityRepository = opportunityRepository;
    }

    @GetMapping
    public List<OpportunityResponse> getAllOpportunities() {

        return opportunityRepository.findAll()
                .stream()
                .map(opportunity -> new OpportunityResponse(
                        opportunity.getOpportunityId(),
                        opportunity.getTitle(),
                        opportunity.getOrganization(),
                        opportunity.getType(),
                        opportunity.getDomain(),
                        opportunity.getLocation(),
                        opportunity.getDuration(),
                        opportunity.getSkills() == null
                                || opportunity.getSkills().isBlank()
                                ? List.of()
                                : Arrays.asList(
                                        opportunity.getSkills().split(",")),
                        opportunity.getMatch(),
                        opportunity.getDeadline() == null
                                ? null
                                : opportunity.getDeadline().toString(),
                        opportunity.getDescription(),
                        opportunity.getAccent(),
                        opportunity.getSymbol()
                ))
                .toList();
    }
}
