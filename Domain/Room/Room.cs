using System;
using System.Collections.Generic;
using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Appointment;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Domain.Room
{
    public class Room :Entity<RoomID>
    {
        public string Type { get; private set; }
        public int Capacity { get; private set; }
        public AssignedEquipment AssignedEquipment { get; private set; }
        public RoomStatus CurrentStatus { get; private set; }
        public AvailabilitySlots MaintenanceSlots { get; private set; }
        public AvailabilitySlots eventSlots { get; private set; }

        public Room()
        {
        }

        public Room( string type, int capacity, AssignedEquipment assignedEquipment, AvailabilitySlots slots)
        {
            Id = new RoomID();
            Type = type ?? throw new ArgumentNullException(nameof(type));
            Capacity = capacity;
            AssignedEquipment = assignedEquipment;
            CurrentStatus = RoomStatus.Available;
            MaintenanceSlots = slots;
            eventSlots = new AvailabilitySlots();
        }
        
        public void AddEventSlot(Slot eventSlot)
        {
            // Check for intersection with maintenance slots
            foreach (var maintenanceSlot in MaintenanceSlots.Slots)
            {
                if (maintenanceSlot.Intersects(eventSlot))
                {
                    throw new InvalidOperationException("The event slot intersects with a maintenance slot.");
                }
            }

            // Check for intersection with other event slots
            foreach (var existingEventSlot in eventSlots.Slots)
            {
                if (existingEventSlot.Intersects(eventSlot))
                {
                    throw new InvalidOperationException("The event slot intersects with another event slot.");
                }
            }

            // Add the event slot if no intersections are found
            eventSlots.AddSlot(eventSlot);
        }
        
        

        public Room(int dtoId, int dtoCapacity, string dtoCurrentStatus, List<Slot> maintenanceSlots, string dtoType, List<string> dtoAssignedEquipment)
        {
            throw new NotImplementedException();
        }

        public void ScheduleMaintenance(Slot maintenanceSlot)
        {
            if (CurrentStatus != RoomStatus.Available)
            {
                throw new InvalidOperationException("Room is not available for maintenance.");
            }
            MaintenanceSlots.AddSlot(maintenanceSlot);
            CurrentStatus = RoomStatus.UnderMaintenance;
        }

        public void CompleteMaintenance()
        {
            CurrentStatus = RoomStatus.Available;
        }

        public void OccupyRoom()
        {
            if (CurrentStatus != RoomStatus.Available)
            {
                throw new InvalidOperationException("Room is not available.");
            }
            CurrentStatus = RoomStatus.Occupied;
        }

        public void VacateRoom()
        {
            CurrentStatus = RoomStatus.Available;
        }
    }
}