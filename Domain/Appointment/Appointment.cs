using System;
using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Domain.Appointment
{
    public class Appointment :Entity<AppointmentID>
    {
        public OperationID OperationID { get; private set; }
        public string RoomID { get; private set; }
        public DateTime DateTime { get; private set; }
        public string Status { get; private set; }
        
        public List<UserEmail> OperatingTeam { get; private set; }

        private Appointment() { }

        
        public Appointment(OperationID operationID, string roomID, DateTime dateTime)
        {
            Id = new AppointmentID(Guid.NewGuid());
            OperationID = operationID ?? throw new ArgumentNullException(nameof(operationID));
            RoomID = roomID ?? throw new ArgumentNullException(nameof(roomID));
            DateTime = dateTime;
            Status = "scheduled";
        }
        
        public Appointment(OperationID operationID, string roomID, DateTime dateTime, List<UserEmail> operatingTeam)
        {
            Id = new AppointmentID(Guid.NewGuid());
            OperationID = operationID ?? throw new ArgumentNullException(nameof(operationID));
            RoomID = roomID ?? throw new ArgumentNullException(nameof(roomID));
            DateTime = dateTime;
            Status = "scheduled";
            OperatingTeam = operatingTeam;
        }

        public Appointment(AppointmentID operationId, OperationID roomId, string dtoRoomId, DateTime dtoDateTime,
            string dtoStatus, List<UserEmail> operatingTeam)
        {
            
            Id = operationId ?? throw new ArgumentNullException(nameof(operationId));
            OperationID = roomId ?? throw new ArgumentNullException(nameof(roomId));
            RoomID = dtoRoomId ?? throw new ArgumentNullException(nameof(dtoRoomId));
            DateTime = dtoDateTime;
            Status = dtoStatus;
            OperatingTeam = operatingTeam;
        }


        public void AssignStaffAndRoom(Staff.Staff staff, string roomId, DateTime timeSlot)
        {
            if (staff == null || roomId == null)
            {
                throw new ArgumentException("Staff and room must be assigned.");
            }
           /* if (!staff.IsAvailable(timeSlot) || !room.IsAvailable(timeSlot))
            {
                throw new InvalidOperationException("Staff or room is unavailable at the specified time.");
            }

            if (!staff.HasSpecialization(OperationID.OperationTypeID) || !room.IsSuitableFor(OperationID.OperationTypeID))
            {
                throw new InvalidOperationException("Staff specialization or room suitability does not match the operation type.");
            }*/
            
            RoomID = roomId;
            DateTime = timeSlot;
        }

        public void Reschedule(DateTime newDateTime)
        {
            DateTime = newDateTime;
        }

        public void Complete()
        {
            Status = "completed";
        }

        public void Cancel()
        {
            Status = "canceled";
        }
    }
}