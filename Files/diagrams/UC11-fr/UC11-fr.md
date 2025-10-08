
# UC 11 - To search patients by attributes

## 1. Engineering Requirements

### 1.1. User Case Description

As an admin, I want to search for patients using various attributes.

### 1.2. Acceptance Criteria

* **AC1:** Admins can search patient profiles by various attributes, including name, email, date of birth, or medical record number.
* **AC2:** The system displays search results in a list view with key patient information (name, email, date of birth).
* **AC3:** Admins can select a profile from the list to view, edit, or delete the patient record.
* **AC4:** The search results are paginated, and filters are available to refine the search results.

### 1.3 Input and Output Data

**Input Data:**

* Search attribute (name, email, medical record number, birth date).

**Output Data:**

* List of patients matching the search criteria or an appropriate message if no matches are found.

### 1.4. System Sequence Diagram (SSD)

![System Sequence Diagram](01.requirements-engineering%20and%20Analysis/uc11_ssd.png)

---

## 2. Analysis

In this use case, the system enables an admin to search for patients using various attributes.

## 3. Design

### 3.1. Sequence Diagram

This sequence diagram represents an interaction that does not fail.

The following interaction can fail for the following reasons:

* The admin does not provide a valid search attribute.
* No patients match the search criteria.

![Sequence Diagram](02.design/svg/uc11_sd.svg)
