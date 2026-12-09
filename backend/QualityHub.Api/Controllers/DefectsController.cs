using Microsoft.AspNetCore.Http.Connections;
using Microsoft.AspNetCore.Mvc;
using QualityHub.Application.DTOs.Defects;
using QualityHub.Application.Interfaces;

namespace QualityHub.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DefectsController : ControllerBase
{
    private readonly IDefectService _defectService;

    public DefectsController(IDefectService defectService)
    {
        _defectService = defectService;
    }

    [HttpGet]
    public async Task<ActionResult<List<DefectDto>>> GetAll()
    {
        var defects = await _defectService.GetAllAsync();
        return Ok(defects);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<DefectDto>> GetByID(int id)
    {
        var defect = await _defectService.GetByIdAsync(id);
        if (defect == null)
            return NotFound();
        return Ok(defect);
    }

    [HttpPost]
    public async Task<ActionResult<DefectDto>> Create(CreateDefectDto dto)
    {
        var defect = await _defectService.CreateAsync(dto);

        return CreatedAtAction(nameof(GetByID), new { id = defect.Id }, defect);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<DefectDto>> Update(int id, UpdateDefectDto dto)
    {
        var defect = await _defectService.UpdateAsync(id, dto);
        if (defect == null)
            return NotFound();
        return Ok(defect);
    }

    [HttpPatch("{id:int}/status")]
    public async Task<ActionResult<DefectDto>> UpdateStatus(int id, UpdateDefectStatusDto dto)
    {
        var defect = await _defectService.UpdateStatusAsync(id, dto);
        if (defect == null)
            return NotFound();
        return Ok(defect);
    }

    [HttpDelete("{id:int}")]
    public async Task<ActionResult> Delete(int id)
    {
        var deleted = await _defectService.DeleteAsync(id);
        if (!deleted)
            return NotFound();
        return NoContent();
    }
}