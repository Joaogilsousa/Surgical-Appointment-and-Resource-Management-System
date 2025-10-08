# UC 7 - To login as a patient

## 1. Engineering Requirements

### 1.1. User Case Description

As a patient, I want to login into the system

### 1.2. Acceptance Criteria

* **AC1:** Patients log in via an external Identity and Access Management (IAM) provider (e.g., Google, Facebook, or hospital SSO).
* **AC2:** After successful authentication via the IAM, patients are redirected to the healthcare system with a valid session.
* **AC3:** Patients have access to their appointment history, medical records, and other features relevant to their profile.
* **AC4:** Sessions expire after a defined period of inactivity, requiring reauthentication.

### 1.3 Input and Output Data

**Input Data:**

* Email and password.

**Output Data:**

* Operation (In)Sucess.

### 1.4. System Sequence Diagram (SSD)

<img src="01.requirements-engineering and Analysis/uc7_ssd.png">

<br>

---

<br>

## 2. Analysis


In this use case, the system enables a backoffice user to login.

**Step-by-Step Process**

**Login:**
The patient begins by accessing the login interface. This interface allows the backoffice user to enter their credentials.

## 3. Design

### 3.1. Sequence Diagram

This sequence diagram represent an interaction that does not fail.

The following interaction can fail for the following reasons:

* The patient does not provide all the required information.
* The patient provides invalid information.

<img src="02.design/svg/uc7_sd.svg">
