namespace lapr5_2024_25_g5.DTOs.Room
{
    public class SlotDTO
    {
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }

        public SlotDTO() { }

        public SlotDTO(DateTime startTime, DateTime endTime)
        {
            StartTime = startTime;
            EndTime = endTime;
        }
    }
}