using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class BirthDate : IValueObject
{
    public DateOnly birthDate { get; private set; }
    
    public BirthDate(DateOnly birthDate)
    {
        ValidateBirthDate(birthDate);
        this.birthDate = birthDate;
    }

    public void ChangeBirthDate(DateOnly birthDate)
    {
        ValidateBirthDate(birthDate);
        this.birthDate = birthDate;
    }

    private void ValidateBirthDate(DateOnly birthDate)
    {
        if (birthDate > DateOnly.FromDateTime(DateTime.Now))
        {
            throw new ArgumentException("Birth date cannot be in the future.");
        }

        var maxAgeDate = DateOnly.FromDateTime(DateTime.Now.AddYears(-150));
        if (birthDate < maxAgeDate)
        {
            throw new ArgumentException("Birth date cannot be more than 150 years ago.");
        }
    }
}