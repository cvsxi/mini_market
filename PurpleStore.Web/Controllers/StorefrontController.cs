using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PurpleStore.Web.Data;
using PurpleStore.Web.Models;

namespace PurpleStore.Web.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StorefrontController(StoreDbContext dbContext) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<StorefrontResponse>> Get()
    {
        var products = await dbContext.Products
            .AsNoTracking()
            .OrderByDescending(product => product.IsFeatured)
            .ThenBy(product => product.Price)
            .Select(product => new ProductCard
            {
                Id = product.Id,
                Name = product.Name,
                Category = product.Category,
                Badge = product.Badge,
                Tone = product.Tone,
                Description = product.Description,
                Price = product.Price,
                Stock = product.Stock,
                ImageUrl = product.ImageUrl,
                IsFeatured = product.IsFeatured
            })
            .ToListAsync();

        var response = new StorefrontResponse
        {
            Brand = "Purple Pulse Store",
            Headline = "Лаконічний фіолетовий магазин із технікою та lifestyle-речами, які виглядають дорого",
            Subheadline = "Один скрол, чистий каталог і швидкий старт на ASP.NET + React з даними з MSSQL.",
            Offer = "Безкоштовна доставка по Києву від 3000 грн",
            Benefits =
            [
                "Окремий API на ASP.NET Core",
                "React-клієнт збирається через Node.js",
                "Товари зберігаються в MSSQL і сідуються автоматично"
            ],
            Products = products,
            TotalStock = products.Sum(product => product.Stock)
        };

        return Ok(response);
    }
}
