using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Data;
using MyTestApp.Api.Models;

namespace MyTestApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LiedjesController : ControllerBase
{
    private readonly AppDbContext _db;

    public LiedjesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<List<Liedje>>> GetAll()
    {
        return await _db.Liedjes.Include(l => l.Genre).ToListAsync();
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Liedje>> GetById(Guid id)
    {
        var liedje = await _db.Liedjes.Include(l => l.Genre).FirstOrDefaultAsync(l => l.TechnicalId == id);
        return liedje is null ? NotFound() : Ok(liedje);
    }

    [HttpPost]
    public async Task<ActionResult<Liedje>> Create(Liedje liedje)
    {
        liedje.TechnicalId = Guid.NewGuid();
        _db.Liedjes.Add(liedje);
        await _db.SaveChangesAsync();
        var created = await _db.Liedjes.Include(l => l.Genre).FirstAsync(l => l.TechnicalId == liedje.TechnicalId);
        return CreatedAtAction(nameof(GetById), new { id = created.TechnicalId }, created);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, Liedje liedje)
    {
        var existing = await _db.Liedjes.FindAsync(id);
        if (existing is null) return NotFound();

        existing.LiedjesId = liedje.LiedjesId;
        existing.Title = liedje.Title;
        existing.GenreId = liedje.GenreId;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var liedje = await _db.Liedjes.FindAsync(id);
        if (liedje is null) return NotFound();

        _db.Liedjes.Remove(liedje);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
