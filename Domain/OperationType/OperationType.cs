using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Domain.OperationType
{
    public class OperationType : Entity<OperationTypeID>
    {
        public string OperationName { get; private set; }
        public List<RequiredStaff> RequiredStaffBySpecialization { get; private set; }
        public TimeSpan EstimatedDuration { get; private set; }
        public bool IsActive { get; private set; }  // New property with default value

        // Parameterless constructor for EF Core
        public OperationType() { }

        public OperationType(string operationName, List<RequiredStaff> requiredStaffBySpecialization, TimeSpan estimatedDuration)
        {
            if (requiredStaffBySpecialization == null)
            {
                throw new ArgumentException("Staff specialization list cannot be null", nameof(requiredStaffBySpecialization));
            }
            Id = new OperationTypeID(Guid.NewGuid());
            OperationName = operationName;
            if(estimatedDuration <= TimeSpan.Zero)
            {
                throw new ArgumentException("Estimated duration must be greater than zero", nameof(estimatedDuration));
            }
            if(requiredStaffBySpecialization == null || !requiredStaffBySpecialization.Any())
            {
                throw new ArgumentException("Staff specialization list cannot be null or empty", nameof(requiredStaffBySpecialization));
            }
            RequiredStaffBySpecialization = requiredStaffBySpecialization;
            EstimatedDuration = estimatedDuration;
            IsActive = true; // Ensure IsActive is true when created
        }

        public void UpdateOperationName(string newOperationName)
        {
            if (string.IsNullOrEmpty(newOperationName))
            {
                throw new ArgumentException("Operation name cannot be null or empty", nameof(newOperationName));
            }
            OperationName = newOperationName;
        }
        
        

        public void MarkAsInactive()
        {
            IsActive = false;
        }
        

        public void UpdateStaff(List<RequiredStaff> requiredStaffBySpecialization)
        {
            if (requiredStaffBySpecialization == null || !requiredStaffBySpecialization.Any())
            {
                throw new ArgumentException("Staff specialization list cannot be null or empty", nameof(requiredStaffBySpecialization));
            }
            RequiredStaffBySpecialization = requiredStaffBySpecialization;
        }

        public void UpdateEstimatedDuration(TimeSpan estimatedDuration)
        {
            if (estimatedDuration <= TimeSpan.Zero)
            {
                throw new ArgumentException("Estimated duration must be greater than zero", nameof(estimatedDuration));
            }
            EstimatedDuration = estimatedDuration;
        }

    }
}