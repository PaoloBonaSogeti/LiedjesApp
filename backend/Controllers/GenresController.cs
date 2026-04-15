using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Data;
using MyTestApp.Api.Models;

namespace MyTestApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GenresController : ControllerBase
{
    private readonly AppDbContext _db;

    public GenresController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<List<Genre>>> GetAll()
    {
        return await _db.Genres.ToListAsync();
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Genre>> GetById(Guid id)
    {
        var genre = await _db.Genres.FindAsync(id);
        return genre is null ? NotFound() : Ok(genre);
    }

    [HttpPost]
    public async Task<ActionResult<Genre>> Create(Genre genre)
    {
        genre.Id = Guid.NewGuid();
        _db.Genres.Add(genre);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = genre.Id }, genre);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, Genre genre)
    {
        var existing = await _db.Genres.FindAsync(id);
        if (existing is null) return NotFound();

        existing.Value = genre.Value;
        existing.Label = genre.Label;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var genre = await _db.Genres.FindAsync(id);
        if (genre is null) return NotFound();

        _db.Genres.Remove(genre);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
