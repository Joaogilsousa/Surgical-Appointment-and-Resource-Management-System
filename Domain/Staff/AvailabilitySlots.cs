using System.ComponentModel.DataAnnotations.Schema;
using lapr5_2024_25_g5.Domain.Staff;

public class AvailabilitySlots
{
    // Collection to hold the slots
    
   // [NotMapped]
    public List<Slot> Slots { get; private set; } = new List<Slot>();

    // Parameterless constructor for EF Core
    public AvailabilitySlots() { }

    // Optionally, a constructor to initialize slots
    public AvailabilitySlots(List<Slot> slots)
    {
        if (slots != null)
        {
            Slots = slots;
        }
    }

    // Method to add a slot
    public void AddSlot(Slot slot)
    {
        Slots.Add(slot);
    }

    // Method to remove a slot
    public void RemoveSlot(Slot slot)
    {
        Slots.Remove(slot);
    }
}