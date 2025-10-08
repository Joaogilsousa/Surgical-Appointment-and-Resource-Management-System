using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Domain.Operation;

public class Operation : Entity<OperationID>
{
    public MedicalRecordNumber PatientID { get; private set; }
    public LicenseNumber DoctorId { get; private set; }
    public OperationTypeID OperationTypeID { get; private set; }
    public Deadline Deadline { get; private set; }
    public Priority Priority { get; private set; }


    Operation()
    {

    }

    public Operation(MedicalRecordNumber patientId, LicenseNumber doctorId, OperationTypeID operationTypeId,
        Deadline deadline, Priority priority)
    {
        Id = new OperationID(Guid.NewGuid().ToString());
        PatientID = patientId ?? throw new ArgumentNullException(nameof(patientId));
        DoctorId = doctorId ?? throw new ArgumentNullException(nameof(doctorId));
        OperationTypeID = operationTypeId ?? throw new ArgumentNullException(nameof(operationTypeId));
        Deadline = deadline ?? throw new ArgumentNullException(nameof(deadline));
        Priority = priority;
    }

    public Operation(MedicalRecordNumber patientId, LicenseNumber doctorId, OperationTypeID operationTypeId,
        Deadline deadline, Priority priority, OperationID id)
    {
        Id = id;
        PatientID = patientId;
        DoctorId = doctorId;
        OperationTypeID = operationTypeId;
        Deadline = deadline;
        Priority = priority;
    }

    public void UpdateOperation( string deadline, Priority priority)
    {
        Deadline = new Deadline(DateOnly.Parse(deadline));
        Priority = priority;
    }
}