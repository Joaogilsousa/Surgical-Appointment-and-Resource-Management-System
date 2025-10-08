namespace lapr5_2024_25_g5.Domain.Shared;

public class UniquArgumentException : Exception
{
    public UniquArgumentException(string message) : base(message)
    {
    }
    
    public UniquArgumentException(string message, string details) : base(message)
    {
        this.Details = details;
    }

    public string Details { get;  }
}