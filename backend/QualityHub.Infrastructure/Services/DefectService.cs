using Microsoft.EntityFrameworkCore;
using QualityHub.Application.DTOs.Defects;
using QualityHub.Application.Interfaces;
using QualityHub.Domain.Entities;
using QualityHub.Domain.Enums;
using QualityHub.Infrastructure.Data;

namespace QualityHub.Infrastructure.Services;

public class DefectService : IDefectService
{
    private readonly QualityHubDbContext _context;

    public DefectService(QualityHubDbContext context)
    {
        _context = context;
    }

    public async Task<List<DefectDto>> GetAllAsync()
    {
        var defects = await _context.Defects
            .AsNoTracking()
            .OrderByDescending(d => d.CreatedAt)
            .ToListAsync();

        return defects.Select(MapToDto).ToList();
    }

    public async Task<DefectDto?> GetByIdAsync(int id)
    {
        var defect = await _context.Defects
            .AsNoTracking()
            .FirstOrDefaultAsync(d => d.Id == id);

        return defect == null
            ? null
            : MapToDto(defect);
    }

    public async Task<DefectDto> CreateAsync(
        CreateDefectDto dto
    )
    {
        var defect = new Defect
        {
            Title = dto.Title.Trim(),
            Description = dto.Description.Trim(),
            Severity = Enum.Parse<DefectSeverity>(
                dto.Severity
            ),
            Status = ParseStatus(dto.Status),
            AssignedTo = dto.AssignedTo.Trim(),
            CreatedAt = DateTime.UtcNow
        };

        _context.Defects.Add(defect);

        await _context.SaveChangesAsync();

        return MapToDto(defect);
    }

    public async Task<DefectDto?> UpdateAsync(
        int id,
        UpdateDefectDto dto
    )
    {
        var defect = await _context.Defects
            .FindAsync(id);

        if (defect == null)
            return null;

        defect.Title = dto.Title.Trim();
        defect.Description = dto.Description.Trim();

        defect.Severity =
            Enum.Parse<DefectSeverity>(dto.Severity);

        defect.Status = ParseStatus(dto.Status);

        defect.AssignedTo = dto.AssignedTo.Trim();

        defect.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return MapToDto(defect);
    }

    public async Task<DefectDto?> UpdateStatusAsync(
        int id,
        UpdateDefectStatusDto dto
    )
    {
        var defect = await _context.Defects
            .FindAsync(id);

        if (defect == null)
            return null;

        defect.Status = ParseStatus(dto.Status);

        defect.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return MapToDto(defect);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var defect = await _context.Defects
            .FindAsync(id);

        if (defect == null)
            return false;

        _context.Defects.Remove(defect);

        await _context.SaveChangesAsync();

        return true;
    }

    private static DefectDto MapToDto(Defect defect)
    {
        return new DefectDto
        {
            Id = defect.Id,
            Title = defect.Title,
            Description = defect.Description,
            Severity = defect.Severity.ToString(),

            Status = defect.Status == DefectStatus.InProgress
                ? "In Progress"
                : defect.Status.ToString(),

            AssignedTo = defect.AssignedTo,

            CreatedAt = DateTime.SpecifyKind(
                defect.CreatedAt,
                DateTimeKind.Utc
            ),

            UpdatedAt = defect.UpdatedAt.HasValue
                ? DateTime.SpecifyKind(
                    defect.UpdatedAt.Value,
                    DateTimeKind.Utc
                )
                : null
        };
    }

    private static DefectStatus ParseStatus(string status)
    {
        return status == "In Progress"
            ? DefectStatus.InProgress
            : Enum.Parse<DefectStatus>(status);
    }
}