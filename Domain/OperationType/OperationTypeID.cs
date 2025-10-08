using System;
using System.Text.Json.Serialization;
using lapr5_2024_25_g5.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.OperationType
{
    public class OperationTypeID : UniqueID
    {
        [JsonConstructor]
        public OperationTypeID(string value) : base(value)
        {
        }

        public OperationTypeID(Guid value) : base(value)
        {
        }
    }
}