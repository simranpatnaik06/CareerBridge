
package com.careerbridge.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "student_profiles")
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "profile_id")
    private Integer profileId;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private String course;

@Column(name = "graduation_year")
private Integer graduationYear;


@Column(columnDefinition = "TEXT")
private String skills;

    @Column(name = "resume_link")
    private String resumeLink;
     @Column(name = "profile_data", columnDefinition = "LONGTEXT")
private String profileData;

    public StudentProfile() {
    }

    public Integer getProfileId() {
        return profileId;
    }

    public void setProfileId(Integer profileId) {
        this.profileId = profileId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public Integer getGraduationYear() {
        return graduationYear;
    }

    public void setGraduationYear(Integer graduationYear) {
        this.graduationYear = graduationYear;
    }

    public String getSkills() {
    return skills;
}

public void setSkills(String skills) {
    this.skills = skills;
}
    public String getResumeLink() {
        return resumeLink;
    }

    public void setResumeLink(String resumeLink) {
        this.resumeLink = resumeLink;
    }
    public String getProfileData() {
    return profileData;
}

public void setProfileData(String profileData) {
    this.profileData = profileData;
}
}
