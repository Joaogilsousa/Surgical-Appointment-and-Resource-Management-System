
# UC 5 - To delete patient data

## 1. Engineering Requirements

### 1.1. User Case Description

As a patient, I want to delete my account and all associated data.

### 1.2. Acceptance Criteria

* **AC1:** Patients can request to delete their account through the profile settings
* **AC2:** The system sends a confirmation email to the patient before proceeding with account deletion
* **AC3:** Upon confirmation, all personal data is permanently deleted from the system within the legally required time frame (e.g., 30 days).
* **AC4:** Patients are notified once the deletion is complete, and the system logs the action for GDPR compliance.
* **AC5:** Some anonymized data may be retained for legal or research purposes, but all identifiable information is erased.


### 1.3 Input and Output Data

**Input Data:**

* No input data is required for this use case.

**Output Data:**

* Confirmation of deletion request via email.
* Final confirmation of data deletion.

### 1.4. System Sequence Diagram (SSD)

<img src="01.requirements-engineering and Analysis/uc5_ssd.png">

<br>

---

<br>

## 2. Analysis

In this use case, the system enables a patient to delete their personal data from the healthcare application. This allows the patient to ensure their data is no longer stored in the system. The following outlines the step-by-step process and the functionalities involved:

**Step-by-Step Process**

**Data Deletion Request:**
The patient begins by sending a request to delete its account and data the data.

**Confirmation Process:**
The system sends a confirmation email to the patient. The patient must confirm the deletion request by clicking on the link in the email.

**Data Deletion:**
Upon confirmation, the system deletes all patient data and sends a final confirmation email to the patient.

## 3. Design

### 3.1. Sequence Diagram

This sequence diagram represents an interaction that does not fail.

<img src="02.design/svg/uc5_sd.svg">

## 4. Tests

```
        [Fact]
        public async Task DeletePatientByEmailAsync_ValidEmail_DeletesPatient()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            await _patientService.RegisterPatient(createDto);
        
            // Act
            var result = await _patientService.DeletePatientByEmailAsync(createDto.email);
        
            // Assert
            Assert.True(result);
        
            var deletedPatient = await _patientService.GetPatientByEmailAsync(createDto.email);
            Assert.Null(deletedPatient);
        }
        
        [Fact]
        public async Task DeletePatientByEmailAsync_InvalidEmail_ReturnsFalse()
        {
            // Act
            var result = await _patientService.DeletePatientByEmailAsync("invalid.email@example.com");
        
            // Assert
            Assert.False(result);
        }
````
