using lapr5_2024_25_g5.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Operation;

public class OperationID : UniqueID
{
    public OperationID(string value) : base(value)
    {
    }

    public OperationID(Guid value) : base(value)
    {
    }
}