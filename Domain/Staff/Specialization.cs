using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Staff
{
    public class Specialization : IValueObject
    {
        public String Area { get; private set; }

        public Specialization(String area)
        {
            // Add validation to ensure only valid specializations are accepted
            var allowedSpecializations = new[] { "Cardiology", "Orthopedics", "Neurology", "Pediatrics", "General Medicine" }; // Example specializations
            if (!allowedSpecializations.Contains(area))
                throw new ArgumentException("Invalid specialization provided.");

            this.Area = area;
        }

        public void ChangeSpecialization(String area)
        {
            var allowedSpecializations = new[] { "Cardiology", "Orthopedics", "Neurology", "Pediatrics", "General Medicine" }; // Example specializations
            if (!allowedSpecializations.Contains(area))
                throw new ArgumentException("Invalid specialization provided.");

            this.Area = area;
        }
    }
}