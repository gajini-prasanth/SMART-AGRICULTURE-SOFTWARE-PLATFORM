package com.smartagri.dto;

import java.math.BigDecimal;
import java.util.List;

public class AuthDtos {

    public static class LoginRequest {
        private String email;
        private String password;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class LoginResponse {
        private String token;
        private Long userId;
        private String username;
        private String email;
        private String fullName;
        private String role;
        private Long farmerId;
        private Long expertId;

        public LoginResponse() {}

        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public Long getFarmerId() { return farmerId; }
        public void setFarmerId(Long farmerId) { this.farmerId = farmerId; }
        public Long getExpertId() { return expertId; }
        public void setExpertId(Long expertId) { this.expertId = expertId; }
    }

    public static class RegisterRequest {
        private String username;
        private String email;
        private String password;
        private String fullName;
        private String phone;
        private String role = "ROLE_FARMER";

        // Farmer specific profile fields
        private String state;
        private String district;
        private String village;
        private String farmLocation;
        private BigDecimal farmSizeAcres;
        private String landType;
        private String soilType;
        private String irrigationType;
        private Integer farmingExperienceYears;
        private String preferredCrops;

        // Expert specific fields
        private String specialization;
        private String qualification;
        private String organization;
        private Integer experienceYears;
        private String licenseNumber;
        private String bio;

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public String getState() { return state; }
        public void setState(String state) { this.state = state; }
        public String getDistrict() { return district; }
        public void setDistrict(String district) { this.district = district; }
        public String getVillage() { return village; }
        public void setVillage(String village) { this.village = village; }
        public String getFarmLocation() { return farmLocation; }
        public void setFarmLocation(String farmLocation) { this.farmLocation = farmLocation; }
        public BigDecimal getFarmSizeAcres() { return farmSizeAcres; }
        public void setFarmSizeAcres(BigDecimal farmSizeAcres) { this.farmSizeAcres = farmSizeAcres; }
        public String getLandType() { return landType; }
        public void setLandType(String landType) { this.landType = landType; }
        public String getSoilType() { return soilType; }
        public void setSoilType(String soilType) { this.soilType = soilType; }
        public String getIrrigationType() { return irrigationType; }
        public void setIrrigationType(String irrigationType) { this.irrigationType = irrigationType; }
        public Integer getFarmingExperienceYears() { return farmingExperienceYears; }
        public void setFarmingExperienceYears(Integer farmingExperienceYears) { this.farmingExperienceYears = farmingExperienceYears; }
        public String getPreferredCrops() { return preferredCrops; }
        public void setPreferredCrops(String preferredCrops) { this.preferredCrops = preferredCrops; }
        public String getSpecialization() { return specialization; }
        public void setSpecialization(String specialization) { this.specialization = specialization; }
        public String getQualification() { return qualification; }
        public void setQualification(String qualification) { this.qualification = qualification; }
        public String getOrganization() { return organization; }
        public void setOrganization(String organization) { this.organization = organization; }
        public Integer getExperienceYears() { return experienceYears; }
        public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }
        public String getLicenseNumber() { return licenseNumber; }
        public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }
    }
}
