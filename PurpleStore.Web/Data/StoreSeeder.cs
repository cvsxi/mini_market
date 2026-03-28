using Microsoft.EntityFrameworkCore;
using PurpleStore.Web.Models;

namespace PurpleStore.Web.Data;

public static class StoreSeeder
{
    public static async Task SeedAsync(StoreDbContext dbContext)
    {
        if (await dbContext.Products.AnyAsync())
        {
            return;
        }

        var products = new[]
        {
            new Product
            {
                Name = "Aura Lamp Mini",
                Category = "Декор та світло",
                Badge = "Хіт продажу",
                Tone = "violet",
                Description = "Компактна LED-лампа з м'яким фіолетовим світлом для робочого столу або спальні.",
                Price = 1890m,
                Stock = 14,
                ImageUrl = "/product-art/aura-lamp.svg",
                IsFeatured = true
            },
            new Product
            {
                Name = "Nebula Headphones",
                Category = "Аудіо",
                Badge = "Новинка",
                Tone = "orchid",
                Description = "Бездротові навушники з активним шумозаглушенням та 32 годинами автономної роботи.",
                Price = 4590m,
                Stock = 8,
                ImageUrl = "/product-art/nebula-headphones.svg",
                IsFeatured = true
            },
            new Product
            {
                Name = "Pulse Bottle",
                Category = "Lifestyle",
                Badge = "Подарунок сезону",
                Tone = "plum",
                Description = "Термопляшка з матовим покриттям, яка тримає температуру напою до 12 годин.",
                Price = 1190m,
                Stock = 22,
                ImageUrl = "/product-art/pulse-bottle.svg",
                IsFeatured = false
            },
            new Product
            {
                Name = "Velvet Keyboard",
                Category = "Робочий простір",
                Badge = "Для креаторів",
                Tone = "iris",
                Description = "Механічна клавіатура у глибокому фіолетовому кольорі з тихими свічами та RGB-підсвіткою.",
                Price = 5390m,
                Stock = 6,
                ImageUrl = "/product-art/velvet-keyboard.svg",
                IsFeatured = true
            }
        };

        await dbContext.Products.AddRangeAsync(products);
        await dbContext.SaveChangesAsync();
    }
}
