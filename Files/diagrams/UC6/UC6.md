# UC 6 - To login as a backoffice user

## 1. Engineering Requirements

### 1.1. User Case Description

As a backoffice, I want to login into the system

### 1.2. Acceptance Criteria

* **AC1:** Backoffice users log in using their username and password.
* **AC2:** Role-based access control ensures that users only have access to features appropriate to their role (e.g., doctors can manage appointments, admins can manage users and settings).
* **AC3:** After five failed login attempts, the user account is temporarily locked, and a notification is sent to the admin.
* **AC4:** Login sessions expire after a period of inactivity to ensure security.

### 1.3 Input and Output Data

**Input Data:**

* Email and password.

**Output Data:**

* Operation (In)Sucess.

### 1.4. System Sequence Diagram (SSD)

<img src="01.requirements-engineering and Analysis/uc6_ssd.png">

<br>

---

<br>

## 2. Analysis


In this use case, the system enables a backoffice user to login.

**Step-by-Step Process**

**Login:**
The backoffice user begins by accessing the login interface. This interface allows the backoffice user to enter their credentials.

## 3. Design

### 3.1. Sequence Diagram

This sequence diagram represent an interaction that does not fail.

The following interaction can fail for the following reasons:

* The backoffice user does not provide all the required information.
* The backoffice user provides invalid information.

<img src="02.design/svg/uc6_sd.svg">
