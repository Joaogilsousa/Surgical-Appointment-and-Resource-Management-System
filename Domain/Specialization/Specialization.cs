using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Domain.Specialization
{
    public class Specialization : Entity<SpecializationID>
    {
        public string SpecializationName { get; private set; }
        
        // Parameterless constructor for EF Core
        public Specialization() { }

        public Specialization(string specializationName)
        {
            if (string.IsNullOrEmpty(specializationName))
            {
                throw new ArgumentException("Specialization name cannot be null or empty", nameof(specializationName));
            }
            SpecializationName = specializationName;
        }

        public void UpdateSpecializationName(string newSpecializationName)
        {
            if (string.IsNullOrEmpty(newSpecializationName))
            {
                throw new ArgumentException("Specialization name cannot be null or empty", nameof(newSpecializationName));
            }
            SpecializationName = newSpecializationName;
        }
    }
}