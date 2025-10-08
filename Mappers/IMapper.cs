namespace lapr5_2024_25_g5.Mappers;

public interface IMapper<E,D,C>
{
    public E ToEntity(D dto);
    public D ToDto(E entity);
    public E toEntity(C createDto);

}
