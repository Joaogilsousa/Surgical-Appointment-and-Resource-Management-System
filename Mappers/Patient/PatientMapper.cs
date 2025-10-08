using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.DTOs;

namespace lapr5_2024_25_g5.Mappers;

public class PatientMapper : IPatientMapper
{
    public PatientMapper()
    {
    }

    public Patient ToEntity(PatientDTO dto)
    {
        throw new NotImplementedException();
    }

    public PatientDTO ToDto(Patient entity)
    {
        return new PatientDTO(entity.fullName.fullName,
            entity.birthDate.birthDate.ToString("yyyy-MM-dd"), entity.gender.gender, entity.Id.AsString(),
            entity.phone.phoneNumber, entity.email.Value, entity.medicalConditions.medicalConditions,
            entity.emergencyContact.emergencyContact, entity.appointmentHistory.appointments);
    }

    public Patient toEntity(CreatePatientDTO createDto)
    {
        DateOnly birthDate = DateOnly.Parse(createDto.birthDate);

        Patient p = new Patient(new FullName(createDto.fullName), new BirthDate(birthDate),
            new Gender(createDto.gender),
            new Phone(createDto.phone), new UserEmail(createDto.email),
            new EmergencyContact(createDto.emergencyContact) );


        return p;
    }
}