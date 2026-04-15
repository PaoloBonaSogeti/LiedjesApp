using Microsoft.EntityFrameworkCore;
using MyTestApp.Api.Models;

namespace MyTestApp.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Liedje> Liedjes => Set<Liedje>();
    public DbSet<Genre> Genres => Set<Genre>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Liedje>(entity =>
        {
            entity.HasKey(e => e.TechnicalId);
            entity.HasOne(e => e.Genre)
                  .WithMany()
                  .HasForeignKey(e => e.GenreId)
                  .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Genre>(entity =>
        {
            entity.HasKey(e => e.Id);
        });

        modelBuilder.Entity<Genre>().HasData(
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000001"), Value = "standaard", Label = "Standaard" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000002"), Value = "kerst", Label = "Kerst" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000003"), Value = "carnaval", Label = "Carnaval" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000004"), Value = "koningsdag", Label = "Koningsdag" },
            new Genre { Id = Guid.Parse("00000000-0000-0000-0000-000000000005"), Value = "anders", Label = "Anders" }
        );
    }
}
