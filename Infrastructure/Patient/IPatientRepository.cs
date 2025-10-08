using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Patient;

namespace lapr5_2024_25_g5.Infrastructure.Patient;

public interface 
    IPatientRepository : IRepository<Domain.Patient.Patient, MedicalRecordNumber>
{

    Task<Domain.Patient.Patient> GetByEmailAsync(string email);
    void Remove(Domain.Patient.Patient patient);
    Task<List<Domain.Patient.Patient>> SearchByNameAsync(string name);
    Task<Domain.Patient.Patient> GetByMedicalRecordNumberAsync(MedicalRecordNumber medicalRecordNumber);
    Task<List<Domain.Patient.Patient>> GetByDateOfBirthAsync(DateTime dateOfBirth);
    public IQueryable<Domain.Patient.Patient> GetAll();
}