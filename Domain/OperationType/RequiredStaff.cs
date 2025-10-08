using lapr5_2024_25_g5.Domain;

namespace lapr5_2024_25_g5.Domain.Staff
{
    public class RequiredStaff
    {
        public RoleType StaffRole { get; private set; }
        public Specialization StaffSpecialization { get; private set; }

        public RequiredStaff(RoleType staffRole, Specialization staffSpecialization)
        {
            if (staffRole != RoleType.DOCTOR && staffRole != RoleType.NURSE && staffRole != RoleType.TECHNICIAN)
            {
                throw new ArgumentException("Invalid staff role provided.");
            }

            StaffRole = staffRole;
            StaffSpecialization = staffSpecialization ?? throw new ArgumentNullException(nameof(staffSpecialization));
        }
    }
}