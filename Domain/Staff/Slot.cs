using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Staff
{
    public class Slot : IValueObject
    {
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }

        public Slot(DateTime startTime, DateTime endTime)
        {
            if (startTime >= endTime)
                throw new ArgumentException("Start time must be before end time.");
            this.StartTime = startTime;
            this.EndTime = endTime;
        }

        public Slot()
        {
            // Initialize with default values if necessary
            StartTime = DateTime.MinValue;
            EndTime = DateTime.MinValue;
        }

        public void ChangeSlot(DateTime startTime, DateTime endTime)
        {
            if (startTime >= endTime)
                throw new ArgumentException("Start time must be before end time.");
            this.StartTime = startTime;
            this.EndTime = endTime;
        }
        
        
        public bool Intersects(Slot other)
        {
            return this.StartTime < other.EndTime && this.EndTime > other.StartTime;
        }
    }
}