using Microsoft.EntityFrameworkCore;
using PurpleStore.Web.Models;

namespace PurpleStore.Web.Data;

public class StoreDbContext(DbContextOptions<StoreDbContext> options) : DbContext(options)
{
    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(entity =>
        {
            entity.Property(product => product.Name).HasMaxLength(120);
            entity.Property(product => product.Category).HasMaxLength(80);
            entity.Property(product => product.Badge).HasMaxLength(40);
            entity.Property(product => product.Tone).HasMaxLength(40);
            entity.Property(product => product.Description).HasMaxLength(500);
            entity.Property(product => product.Price).HasPrecision(10, 2);
        });
    }
}
