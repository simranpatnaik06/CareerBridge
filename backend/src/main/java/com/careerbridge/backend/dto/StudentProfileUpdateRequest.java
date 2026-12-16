
package com.careerbridge.backend.dto;

public class StudentProfileUpdateRequest {

    private String course;
    private Integer graduationYear;
    private String skills;
    private String resumeLink;
    private String profileData;
    private String name;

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
    public String getName() {
    return name;
}

public void setName(String name) {
    this.name = name;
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
