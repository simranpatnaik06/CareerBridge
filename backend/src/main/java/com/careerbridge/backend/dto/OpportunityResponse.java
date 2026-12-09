package com.careerbridge.backend.dto;

import java.util.List;

public record OpportunityResponse(
    Integer id,
    String title,
    String company,
    String type,
    String domain,
    String location,
    String duration,
    List<String> skills,
    Integer match,
    String deadline,
    String description,
    String accent,
    String symbol
) {
}