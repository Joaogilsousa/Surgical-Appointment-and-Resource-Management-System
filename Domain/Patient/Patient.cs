using DDDSample1.Domain.Shared;
using Domain.Shared;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Infrastructure.Patient;

namespace lapr5_2024_25_g5.Domain.Patient;

public class Patient : Entity<MedicalRecordNumber>, IAggregateRoot
{
    public FullName fullName { get; private set; }
    public BirthDate birthDate { get; private set; }
    public Gender gender { get; private set; }
    public Phone phone { get; private set; }
    public UserEmail email { get; private set; }
    public MedicalConditions medicalConditions { get; private set; }
    public EmergencyContact emergencyContact { get; private set; }
    public AppointmentHistory appointmentHistory { get; private set; }
    public Password password { get; private set; }
    
    public bool IsActive { get; private set; }  // New property with default value


    // Parameterless constructor for EF Core
    public Patient() { }

    public Patient( FullName fullName, BirthDate birthDate, Gender gender,
        MedicalRecordNumber id, Phone phone, UserEmail email, MedicalConditions medicalConditions,
        EmergencyContact emergencyContact, AppointmentHistory appointmentHistory)
    {

        this.fullName = fullName;
        this.birthDate = birthDate;
        this.gender = gender;
        Id = id;
        this.phone = phone;
        this.email = email;
        this.medicalConditions = medicalConditions;
        this.emergencyContact = emergencyContact;
        this.appointmentHistory = appointmentHistory;
        IsActive = true; // Ensure IsActive is true when created
    }

    public Patient( FullName fullName, BirthDate birthDate, Gender gender,
        Phone phone, UserEmail email, MedicalConditions medicalConditions, EmergencyContact emergencyContact,
        AppointmentHistory appointmentHistory, Password password)
    {

        this.fullName = fullName;
        this.birthDate = birthDate;
        this.gender = gender;
        Id = new MedicalRecordNumber(Guid.NewGuid());
        this.phone = phone;
        this.email = email;
        this.medicalConditions = medicalConditions;
        this.emergencyContact = emergencyContact;
        this.appointmentHistory = appointmentHistory;
        this.password = password;
        IsActive = true; // Ensure IsActive is true when created
    }
    
    
    
    public Patient( FullName fullName, BirthDate birthDate, Gender gender,
        Phone phone, UserEmail email, EmergencyContact emergencyContact)
    {

        this.fullName = fullName;
        this.birthDate = birthDate;
        this.gender = gender;
        Id = new MedicalRecordNumber(Guid.NewGuid());
        this.phone = phone;
        this.email = email;
        this.medicalConditions = new MedicalConditions(new List<string>());
        this.emergencyContact = emergencyContact;
        this.appointmentHistory = new AppointmentHistory(new List<string>());
        IsActive = true; // Ensure IsActive is true when created
    }

    public Patient( FullName fullName, BirthDate birthDate, Gender gender,
        MedicalRecordNumber id, Phone phone, UserEmail email, MedicalConditions medicalConditions,
        EmergencyContact emergencyContact, AppointmentHistory appointmentHistory, Password password)
    {

        this.fullName = fullName;
        this.birthDate = birthDate;
        this.gender = gender;
        Id = id;
        this.phone = phone;
        this.email = email;
        this.medicalConditions = medicalConditions;
        this.emergencyContact = emergencyContact;
        this.appointmentHistory = appointmentHistory;
        this.password = password;
        IsActive = true; // Ensure IsActive is true when created
    }
    
    
    
    public void UpdateFullName(string fullName)
    {
        this.fullName = new FullName(fullName);
    }

    public void UpdatePhone(string phone)
    {
        this.phone = new Phone(phone);
    }

    public void UpdateEmail(string email)
    {
        this.email = new UserEmail(email);
    }

    public void UpdateMedicalConditions(List<string> medicalConditions)
    {
        this.medicalConditions = new MedicalConditions(medicalConditions);
    }

    public void UpdateEmergencyContact(string emergencyContact)
    {
        this.emergencyContact = new EmergencyContact(emergencyContact);
    }
    
    public void deactivatePatient()
    {
        IsActive = false;
    }
    
    
   
    public void ClearSensitiveInformation()
    {
        this.fullName = new FullName("anonymous");
        this.birthDate = new BirthDate(new DateOnly(1900, 1, 1)); // Default date
        this.phone = new Phone(Guid.NewGuid().ToString()); // Unique anonymous phone
        this.email = new UserEmail(Guid.NewGuid().ToString()); // Unique anonymous email
        this.emergencyContact = new EmergencyContact("anonymous");
        this.password = new Password("Anonymous1."); // Placeholder password

       
    }
    
}
