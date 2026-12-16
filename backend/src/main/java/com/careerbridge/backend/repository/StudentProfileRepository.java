
package com.careerbridge.backend.repository;

import com.careerbridge.backend.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Integer> {

    Optional<StudentProfile> findByUserUserId(Integer userId);
}
