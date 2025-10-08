using DDDSample1.Infrastructure.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Infrastructure;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Infrastructure.Patient;

public class PatientRepository : BaseRepository<Domain.Patient.Patient, MedicalRecordNumber>, IPatientRepository
{
    private readonly DbSet<Domain.Patient.Patient?> _dbSet;

    public PatientRepository(HospitalContext dbContext) : base(dbContext.Patients)
    {
        _dbSet = dbContext.Set<Domain.Patient.Patient>();
    }

    public async Task<Domain.Patient.Patient> GetByEmailAsync(string email)
    {
        return await _dbSet.FirstOrDefaultAsync(u => u.email.Equals(new UserEmail(email)));
    }

    public void Remove(Domain.Patient.Patient patient)
    {
        _dbSet.Remove(patient);
    }
    
    public async Task<List<Domain.Patient.Patient>> SearchByNameAsync(string name)
    {
        return await _dbSet
            .Where(p => p.fullName.fullName.Contains(name))
            .ToListAsync();
    }
    
    public async Task<Domain.Patient.Patient> GetByMedicalRecordNumberAsync(MedicalRecordNumber medicalRecordNumber)
    {
        return await _dbSet.FirstOrDefaultAsync(p => p.Id.Equals(medicalRecordNumber));
    }
    
    public async Task<List<Domain.Patient.Patient>> GetByDateOfBirthAsync(DateTime dateOfBirth)
    {
        return await _dbSet
            .Where(p => EF.Property<DateTime>(p, "birthDate").Year == dateOfBirth.Year &&
                        EF.Property<DateTime>(p, "birthDate").Month == dateOfBirth.Month &&
                        EF.Property<DateTime>(p, "birthDate").Day == dateOfBirth.Day)
            .ToListAsync();
    }
    
    public IQueryable<Domain.Patient.Patient> GetAll()
    {
        return _dbSet.AsQueryable();
    }
}