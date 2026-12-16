package com.careerbridge.backend.dto;

public class StudentProfileResponse {

    private String name;
    private String email;
    private String course;
    private Integer graduationYear;
    private String skills;
    private String resumeLink;
    private String profileData;

    public StudentProfileResponse(
        String name,
        String email,
        String course,
        Integer graduationYear,
        String skills,
        String resumeLink,
        String profileData) {

    this.name = name;
    this.email = email;
    this.course = course;
    this.graduationYear = graduationYear;
    this.skills = skills;
    this.resumeLink = resumeLink;
    this.profileData = profileData;
}
    

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getCourse() { return course; }
    public Integer getGraduationYear() { return graduationYear; }
    public String getSkills() { return skills; }
    public String getResumeLink() { return resumeLink; }

    public String getProfileData() {
    return profileData;
}
}
