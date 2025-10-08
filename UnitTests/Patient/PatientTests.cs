using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Shared;
using Xunit;

namespace lapr5_2024_25_g5.UnitTests.Patient;

[Collection("PatientTests")]
public class PatientTests
{
    [Fact]
    public void Constructor_ValidParameters_ShouldCreatePatient()
    {
        // Arrange
        var fullName = new FullName("John Doe");
        var birthDate = new BirthDate(new DateOnly(1990, 5, 20));
        var gender = new Gender("Male");
        var phone = new Phone("914208253");
        var email = new UserEmail("john.doe@example.com");
        var medicalConditions = new MedicalConditions(new List<string> { "Diabetes" });
        var emergencyContact = new EmergencyContact("Jane Doe - 0987654321");
        var appointmentHistory = new AppointmentHistory(new List<string>());

        // Act
        var patient = new Domain.Patient.Patient(fullName, birthDate, gender, phone, email, medicalConditions,
            emergencyContact,
            appointmentHistory, new Password("SecurePassword123_"));

        // Assert
        Assert.NotNull(patient);
        Assert.Equal(fullName, patient.fullName);
        Assert.Equal(birthDate, patient.birthDate);
        Assert.Equal(gender, patient.gender);
        Assert.Equal(phone, patient.phone);
        Assert.Equal(email, patient.email);
        Assert.Equal(medicalConditions, patient.medicalConditions);
        Assert.Equal(emergencyContact, patient.emergencyContact);
        Assert.Equal(appointmentHistory, patient.appointmentHistory);
        Assert.NotNull(patient.password);
    }


    [Fact]
    public void UpdateFullName_ValidName_ShouldUpdateFullName()
    {
        // Arrange
        var patient = new Domain.Patient.Patient(new FullName("John Doe"), new BirthDate(new DateOnly(1990, 5, 20)),
            new Gender("Male"),
            new Phone("914208253"), new UserEmail("john.doe@example.com"), null, null, null, null);
        var newFullName = "Jane Doe";

        // Act
        patient.UpdateFullName(newFullName);

        // Assert
        Assert.Equal(new FullName(newFullName).fullName, patient.fullName.fullName);
    }

    [Fact]
    public void UpdatePhone_ValidPhone_ShouldUpdatePhone()
    {
        // Arrange
        var patient = new Domain.Patient.Patient(new FullName("John Doe"), new BirthDate(new DateOnly(1990, 5, 20)),
            new Gender("Male"),
            new Phone("914208253"), new UserEmail("john.doe@example.com"), null, null, null, null);
        var newPhone = "914208253";

        // Act
        patient.UpdatePhone(newPhone);

        // Assert
        Assert.Equal(new Phone(newPhone).phoneNumber, patient.phone.phoneNumber);
    }

    [Fact]
    public void UpdateEmail_ValidEmail_ShouldUpdateEmail()
    {
        // Arrange
        var patient = new Domain.Patient.Patient(new FullName("John Doe"), new BirthDate(new DateOnly(1990, 5, 20)),
            new Gender("Male"),
            new Phone("914208253"), new UserEmail("john.doe@example.com"), null, null, null, null);
        var newEmail = "jane.doe@example.com";

        // Act
        patient.UpdateEmail(newEmail);

        // Assert
        Assert.Equal(new UserEmail(newEmail).Value, patient.email.Value);
    }

    [Fact]
    public void UpdateMedicalConditions_ValidConditions_ShouldUpdateMedicalConditions()
    {
        // Arrange
        var patient = new Domain.Patient.Patient(new FullName("John Doe"), new BirthDate(new DateOnly(1990, 5, 20)),
            new Gender("Male"),
            new Phone("914208253"), new UserEmail("john.doe@example.com"), new MedicalConditions(new List<string>()),
            null, null, null);
        var newConditions = new List<string> { "Asthma", "Allergy" };
        // Act
        patient.UpdateMedicalConditions(newConditions);

        // Assert
        Assert.Equal(new MedicalConditions(newConditions).medicalConditions, patient.medicalConditions.medicalConditions);
    }

    [Fact]
    public void UpdateEmergencyContact_ValidContact_ShouldUpdateEmergencyContact()
    {
        // Arrange
        var patient = new Domain.Patient.Patient(new FullName("John Doe"), new BirthDate(new DateOnly(1990, 5, 20)),
            new Gender("Male"),
            new Phone("914208253"), new UserEmail("john.doe@example.com"), null,
            new EmergencyContact("Jane Doe - 0987654321"), null, null);
        var newContact = "John Smith - 0123456789";

        // Act
        patient.UpdateEmergencyContact(newContact);

        // Assert
        Assert.Equal(new EmergencyContact(newContact).emergencyContact, patient.emergencyContact.emergencyContact);
    }
}