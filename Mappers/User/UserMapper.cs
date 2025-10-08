using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.DTOs;

namespace lapr5_2024_25_g5.Mappers
{
    public class UserMapper : IUserMapper
    {
        public UserMapper()
        {
        }

        public User ToEntity(UserDTO dto)
        {
            throw new NotImplementedException();
        }

        public UserDTO ToDto(User entity)
        {
            return new UserDTO
            (
                entity.Id.AsString(),
                entity.Name,
                entity.Email.Value,
                entity.Role.ToString()
            );
        }
        
        public User toEntity(CreatePatientUserDto createDto)
        {
            return new User(createDto.Name, "PATIENT", new UserEmail(createDto.Email));
        }

        public User toEntity(CreateUserDTO createDto)
        {
            return new User(createDto.Name, createDto.Role, new UserEmail(createDto.Email));
        }
    }

}