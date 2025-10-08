using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class Gender : IValueObject
{
    public String gender { get; private set; }

    public Gender(String gender)
    {
        this.gender = gender;
    }

    public void ChangeGender(String gender)
    {
        this.gender = gender;
    }
}