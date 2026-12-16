
package com.careerbridge.backend.controller;

import com.careerbridge.backend.dto.StudentProfileResponse;
import com.careerbridge.backend.dto.StudentProfileUpdateRequest;
import com.careerbridge.backend.entity.StudentProfile;
import com.careerbridge.backend.repository.StudentProfileRepository;
import com.careerbridge.backend.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Transactional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student/profile")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentProfileController {

    private final StudentProfileRepository profileRepository;
    private final UserRepository userRepository;

    public StudentProfileController(
            StudentProfileRepository profileRepository,
            UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<?> getProfile(HttpServletRequest request) {

        String email = (String) request.getAttribute("authenticatedEmail");

        if (email == null) {
            return ResponseEntity.status(401).body("Unauthorized.");
        }

        return userRepository.findByEmail(email)
                .flatMap(user -> profileRepository.findByUserUserId(user.getUserId()))
                .<ResponseEntity<?>>map(profile -> ResponseEntity.ok(
                        new StudentProfileResponse(
                                profile.getUser().getName(),
                                profile.getUser().getEmail(),
                                profile.getCourse(),
                                profile.getGraduationYear(),
                                profile.getSkills(),
                                profile.getResumeLink(),
                                profile.getProfileData()
                        )
                ))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping
    @Transactional
    public ResponseEntity<?> updateProfile(
            @RequestBody StudentProfileUpdateRequest request,
            HttpServletRequest httpRequest) {

        String email = (String) httpRequest.getAttribute("authenticatedEmail");

        if (email == null) {
            return ResponseEntity.status(401).body("Unauthorized.");
        }

        var user = userRepository.findByEmail(email);

        if (user.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        var currentUser = user.get();

        var profile = profileRepository.findByUserUserId(currentUser.getUserId());

        if (profile.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        if (request.getName() != null && !request.getName().isBlank()) {
            currentUser.setName(request.getName().trim());
            userRepository.save(currentUser);
        }

        StudentProfile studentProfile = profile.get();

        // Update only fields that were provided.
        if (request.getCourse() != null) {
            studentProfile.setCourse(request.getCourse());
        }

        if (request.getGraduationYear() != null) {
            studentProfile.setGraduationYear(request.getGraduationYear());
        }

        if (request.getSkills() != null) {
            studentProfile.setSkills(request.getSkills());
        }

        if (request.getResumeLink() != null) {
            studentProfile.setResumeLink(request.getResumeLink());
        }

        if (request.getProfileData() != null) {
            studentProfile.setProfileData(request.getProfileData());
        }

        profileRepository.save(studentProfile);

        return ResponseEntity.ok("Profile updated successfully.");
    }
}
