
package com.careerbridge.backend.service;

import com.careerbridge.backend.dto.LoginRequest;
import com.careerbridge.backend.dto.RegisterRequest;
import com.careerbridge.backend.entity.User;
import com.careerbridge.backend.entity.StudentProfile;
import com.careerbridge.backend.repository.UserRepository;
import com.careerbridge.backend.repository.StudentProfileRepository;
import com.careerbridge.backend.config.JwtUtil;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final StudentProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    public AuthService(
        UserRepository userRepository,
        StudentProfileRepository profileRepository,
        PasswordEncoder passwordEncoder,
        JwtUtil jwtUtil) {

    this.userRepository = userRepository;
    this.profileRepository = profileRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtUtil = jwtUtil;
}

    @Transactional
    public String register(RegisterRequest request) {

        if (request.getName() == null || request.getName().isBlank()
                || request.getEmail() == null || request.getEmail().isBlank()
                || request.getPassword() == null || request.getPassword().isBlank()) {
            throw new IllegalArgumentException("Name, email and password are required.");
        }

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email is already registered.");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setRole("STUDENT");

        userRepository.save(user);

        StudentProfile profile = new StudentProfile();
profile.setUser(user);

// New accounts start with empty personal profile data.
profile.setCourse(null);
profile.setGraduationYear(null);
profile.setSkills(null);
profile.setResumeLink(null);
profile.setProfileData("{}");

profileRepository.save(profile);

        return "Registration successful.";
        
    }

public String login(LoginRequest request) {

    if (request.getEmail() == null || request.getEmail().isBlank()
            || request.getPassword() == null || request.getPassword().isBlank()) {
        throw new IllegalArgumentException("Email and password are required.");
    }

    String email = request.getEmail().trim().toLowerCase();

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

    if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
        throw new IllegalArgumentException("Invalid email or password.");
    }

return jwtUtil.generateToken(user.getEmail(), user.getRole());}

}
