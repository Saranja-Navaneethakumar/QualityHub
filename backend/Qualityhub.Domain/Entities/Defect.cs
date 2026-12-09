using QualityHub.Domain.Enums;
namespace QualityHub.Domain.Entities;

public class Defect
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public DefectSeverity Severity { get; set; }
        = DefectSeverity.Medium;

    public DefectStatus Status { get; set; }
        = DefectStatus.Open;

    public string AssignedTo { get; set; }
        = string.Empty;

    public DateTime CreatedAt { get; set; }
        = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }
}