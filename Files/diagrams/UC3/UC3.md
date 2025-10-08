# UC 3 - To register for healthcare application

## 1. Engineering Requirements

### 1.1. User Case Description

As a patient, I want to register a healthcare application

### 1.2. Acceptance Criteria

* **AC1:** Patients can self-register using the external IAM system.
* **AC2:** During registration, patients provide personal details (e.g., name, email, phone) and create a profile.
* **AC3:** The system validates the email address by sending a verification email with a confirmation link.
* **AC4:** Patients cannot list their appointments without completing the registration process

### 1.3 Input and Output Data

**Input Data:**

* Patient's personal details (e.g., name, email, phone).

**Output Data:**

* Operation (In)Sucess.

### 1.4. System Sequence Diagram (SSD)

<img src="01.requirements-engineering and Analysis/uc3_ssd.png">

<br>

---

<br>

## 2. Analysis


In this use case, the system enables a patient to register for a healthcare application. This allows the patient to access healthcare services and manage their appointments. The following outlines the step-by-step process and the functionalities involved:

**Step-by-Step Process**

**Self-Registration:**
The patient begins by accessing the registration interface. This interface allows the patient to enter their personal details such as name, email, and phone number. The patient also creates a profile by setting up a username and password.

**Email Verification:**
After submitting the registration form, the system sends a verification email to the provided email address. The patient must click on the confirmation link in the email to verify their email address.

**Profile Activation:**
Once the email is verified, the patient's profile is activated, allowing them to log in and access the healthcare application. The system ensures that the patient cannot list their appointments without completing the registration process.

## 3. Design

### 3.1. Sequence Diagram

This sequence diagram represent an interaction that does not fail.

The following interaction can fail for the following reasons:

* The patient does not provide all the required information.
* The patient provides invalid information.

<img src="02.design/svg/uc3_sd.png">

