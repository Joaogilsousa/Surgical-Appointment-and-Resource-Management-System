namespace lapr5_2024_25_g5.Domain.Operation;

public class Deadline
{
    public DateOnly deadline { get; private set; }
    
    public Deadline(DateOnly deadline)
    {
        this.deadline = deadline;
    }
    
    public override bool Equals(object obj)
    {
        if (obj is Deadline other)
        {
            return this.deadline.Equals(other.deadline);
        }
        return false;
    }
    
    
}