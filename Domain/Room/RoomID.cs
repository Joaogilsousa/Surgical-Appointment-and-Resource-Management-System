using System;
using System.Text.Json.Serialization;

namespace DDDSample1.Domain.Shared
{
    public class RoomID : EntityId
    {
        private static int _counter = 0; // Contador para gerar IDs únicos.

        
        public RoomID() : base(++_counter)
        {
        }

        [JsonConstructor]
        public RoomID(int value) : base(value)
        {
        }



        public override string ToString()
        {
            return Value.ToString();
        }

        protected override object createFromString(string text)
        {
            if (int.TryParse(text, out int roomId))
            {
                return roomId;
            }
            throw new ArgumentException("Invalid RoomID format.");
        }

        public override string AsString()
        {
            return ObjValue.ToString();
        }

        public static RoomID FromValue(int value)
        {
            return new RoomID(value);
        }

        public int Value => (int)ObjValue;
    }
}