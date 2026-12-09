using System.ComponentModel.DataAnnotations;

namespace QualityHub.Application.DTOs.Defects;

public class UpdateDefectStatusDto
{
    [Required]
    [RegularExpression("^(Open|In Progress|Resolved|Closed)$")]
    public string Status { get; set; } = string.Empty;
}