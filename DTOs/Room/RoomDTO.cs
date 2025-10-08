namespace lapr5_2024_25_g5.DTOs.Room
{
    public class RoomDTO
    {
        public int Id { get; set; }
        public int Capacity { get; set; }
        public string CurrentStatus { get; set; }
        public List<SlotDTO> MaintenanceSlots { get; set; }
        public string Type { get; set; }
        public List<string> AssignedEquipment { get; set; }
        public List<SlotDTO> EventSlots { get; set; }

        public RoomDTO() { }

        public RoomDTO(int id, int capacity, string currentStatus, List<SlotDTO> maintenanceSlots, string type, List<string> assignedEquipment)
        {
            Id = id;
            Capacity = capacity;
            CurrentStatus = currentStatus;
            MaintenanceSlots = maintenanceSlots;
            Type = type;
            AssignedEquipment = assignedEquipment;
        }
    }
}