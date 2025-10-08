namespace lapr5_2024_25_g5.Domain.Shared;

public class InexistentObjectException : Exception
{
    
    public InexistentObjectException(string message) : base(message)
    {
    }
    
    public InexistentObjectException(string message, string details) : base(message)
    {
        this.Details = details;
    }

    public string Details { get;  }
}