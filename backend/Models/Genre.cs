namespace MyTestApp.Api.Models;

public class Genre
{
    public Guid Id { get; set; }
    public string Value { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
}
