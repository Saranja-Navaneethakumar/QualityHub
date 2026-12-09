using QualityHub.Application.DTOs.Defects;
namespace QualityHub.Application.Interfaces;

public interface IDefectService
{
    Task<List<DefectDto>> GetAllAsync();
    Task<DefectDto?> GetByIdAsync(int id);

    Task<DefectDto> CreateAsync(
        CreateDefectDto dto
    );

    Task<DefectDto?> UpdateAsync(
        int id,
        UpdateDefectDto dto
    );

    Task<DefectDto?> UpdateStatusAsync(
        int id,
        UpdateDefectStatusDto dto
    );

    Task<bool> DeleteAsync(int id);
}
