using System.ComponentModel.DataAnnotations;

namespace QualityHub.Application.DTOs.Defects;

public class CreateDefectDto
{
    [Required]
    [StringLength(100, MinimumLength = 5)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(2000, MinimumLength = 10)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [RegularExpression("^(Low|Medium|High|Critical)$")]
    public string Severity { get; set; } = "Medium";

    [Required]
    [RegularExpression("^(Open|In Progress|Resolved|Closed)$")]
    public string Status { get; set; } = "Open";

    [Required]
    [StringLength(100)]
    public string AssignedTo { get; set; } = string.Empty;
}