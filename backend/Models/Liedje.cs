namespace MyTestApp.Api.Models;

public class Liedje
{
    public Guid TechnicalId { get; set; }
    public string LiedjesId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public Guid GenreId { get; set; }
    public Genre? Genre { get; set; }
}
