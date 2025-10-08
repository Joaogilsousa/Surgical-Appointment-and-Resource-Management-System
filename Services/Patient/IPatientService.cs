using lapr5_2024_25_g5.DTOs;

namespace lapr5_2024_25_g5.Services;

public interface IPatientService
{
    Task<PatientDTO> RegisterPatient(CreatePatientDTO dto);


    Task<List<PatientDTO>> GetPatients();
    
    Task<PatientDTO> GetPatientByEmailAsync(string email);
    
    Task<PatientDTO> UpdatePatientAsync(Guid id, UpdatePatientDTO dto);
    
    Task<PatientDTO> UpdatePatientHimselfAsync(String email, UpdatePatientDTO dto);
    
    Task<bool> DeletePatientByEmailAsync(string email);
    
    Task<List<PatientDTO>> SearchByNameAsync(string name);
    
    Task<PatientDTO> GetPatientByMedicalRecordNumberAsync(string medicalRecordNumber);
    
    Task<List<PatientDTO>> SearchByBirthDateAsync(string birthDate);

    Task<List<PatientDTO>> SearchPatients(string name, string medicalRecordNumber, string birthDate);

}