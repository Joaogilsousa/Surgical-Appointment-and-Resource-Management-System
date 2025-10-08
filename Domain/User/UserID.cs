using System.Text.Json.Serialization;
using lapr5_2024_25_g5.Domain.Shared;

namespace lapr5_2024_25_g5.Domain;

public class UserID : UniqueID
{
    [JsonConstructor]
    public UserID(Guid value) : base(value)
    {
    }
    public UserID(string value) : base(value)
    {
    }
    
    public override string AsString()
    {
        return base.ObjValue.ToString();
    }
    
    protected override object createFromString(string text)
    {
        return new Guid(text);
    }
    
    public Guid AsGuid(){
        return (Guid) base.ObjValue;
    }
}