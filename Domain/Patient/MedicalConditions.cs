using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class MedicalConditions : IValueObject
{
    public List<String> medicalConditions { get; private set; }
    
    public MedicalConditions(List<String> medicalConditions)
    {
        this.medicalConditions = medicalConditions;
    }
    
    public void addMedicalCondition(String medicalCondition)
    {
        this.medicalConditions.Add(medicalCondition);
    }
    
    public bool equals(MedicalConditions medicalConditions)
    {
        return this.medicalConditions.SequenceEqual(medicalConditions.medicalConditions);
    }
}