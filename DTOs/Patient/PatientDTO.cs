using lapr5_2024_25_g5.Domain;

namespace lapr5_2024_25_g5.DTOs;

public class PatientDTO
{

    public String fullName { get;  set; }
    public String  birthDate { get;  set; }
    public String gender { get;  set; }
    public String medicalRecordNumber { get;  set; }
    public String phone { get;  set; }
    public String email { get;  set; }
    public List<String> medicalConditions { get;  set; }
    public String emergencyContact { get;  set; }
    public List<String> appointmentHistory { get;  set; }
    public bool IsActive { get;  set; }

    public PatientDTO( string fullName, string birthDate, string gender, string medicalRecordNumber, string phone, string email, List<String> medicalConditions, string emergencyContact, List<String> appointmentHistory)
    {

        this.fullName = fullName;
        this.birthDate = birthDate;
        this.gender = gender;
        this.medicalRecordNumber = medicalRecordNumber;
        this.phone = phone;
        this.email = email;
        this.medicalConditions = medicalConditions;
        this.emergencyContact = emergencyContact;
        this.appointmentHistory = appointmentHistory;
        IsActive = true; // Ensure IsActive is true when created
    }

    public PatientDTO(string fullName, string birthDate, string gender, string medicalRecordNumber, string phone,
        string email, List<String> medicalConditions, string emergencyContact, List<String> appointmentHistory,
        bool isActive)
    {

        this.fullName = fullName;
        this.birthDate = birthDate;
        this.gender = gender;
        this.medicalRecordNumber = medicalRecordNumber;
        this.phone = phone;
        this.email = email;
        this.medicalConditions = medicalConditions;
        this.emergencyContact = emergencyContact;
        this.appointmentHistory = appointmentHistory;
        IsActive = isActive;
        
    }
}