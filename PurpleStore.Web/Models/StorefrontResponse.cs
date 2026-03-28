namespace PurpleStore.Web.Models;

public class StorefrontResponse
{
    public string Brand { get; init; } = string.Empty;

    public string Headline { get; init; } = string.Empty;

    public string Subheadline { get; init; } = string.Empty;

    public string Offer { get; init; } = string.Empty;

    public IReadOnlyList<string> Benefits { get; init; } = Array.Empty<string>();

    public IReadOnlyList<ProductCard> Products { get; init; } = Array.Empty<ProductCard>();

    public int TotalStock { get; init; }
}

public class ProductCard
{
    public int Id { get; init; }

    public string Name { get; init; } = string.Empty;

    public string Category { get; init; } = string.Empty;

    public string Badge { get; init; } = string.Empty;

    public string Tone { get; init; } = string.Empty;

    public string Description { get; init; } = string.Empty;

    public decimal Price { get; init; }

    public int Stock { get; init; }

    public string ImageUrl { get; init; } = string.Empty;

    public bool IsFeatured { get; init; }
}
