using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Appointment;
using lapr5_2024_25_g5.DTOs.Appointment;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Mappers.Appointment
{
    public class AppointmentMapper : IAppointmentMapper
    {
        public Domain.Appointment.Appointment ToEntity(CreateAppointmentDTO createDto)
        {
            var operatingTeam = createDto.OperatingTeam.Select(email => new UserEmail(email)).ToList();

            return new Domain.Appointment.Appointment(
                new OperationID(createDto.OperationID),
                createDto.RoomID,
                createDto.DateTime,
                operatingTeam
            );
        }

        public AppointmentDTO ToDto(Domain.Appointment.Appointment entity)
        {
            var operatingTeam = entity.OperatingTeam.Select(email => email.Value).ToList();

            return new AppointmentDTO
            {
                AppointmentID = entity.Id.AsString(),
                OperationID = entity.OperationID.AsString(),
                RoomID = entity.RoomID,
                DateTime = entity.DateTime,
                Status = entity.Status,
                OperatingTeam = operatingTeam
            };
        }
        
        public Domain.Appointment.Appointment ToEntity(AppointmentDTO dto)
        {
            var operatingTeam = dto.OperatingTeam.Select(email => new UserEmail(email)).ToList();

            return new Domain.Appointment.Appointment(
                new AppointmentID(Guid.Parse(dto.AppointmentID)),
                new OperationID(dto.OperationID),
                dto.RoomID,
                dto.DateTime,
                dto.Status,
                operatingTeam
            );
        }
        
    }
}