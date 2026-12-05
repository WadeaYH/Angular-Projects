import { ProductService } from './product.service';

describe('ProductService', () => {
  const service = new ProductService();

  it('provides 12 products with unique IDs across five categories', () => {
    const products = service.getProducts();
    expect(products.length).toBe(12);
    expect(new Set(products.map(product => product.id)).size).toBe(12);
    expect(service.getCategories().length).toBe(5);
  });

  it('finds a product by ID and handles invalid IDs', () => {
    expect(service.getProductById(1)?.name).toBe('gaming laptop');
    expect(service.getProductById(999)).toBeUndefined();
    expect(service.getProductById(NaN)).toBeUndefined();
  });

  it('filters products by category', () => {
    const laptops = service.getProductsByCategory('laptops');
    expect(laptops.length).toBe(3);
    expect(laptops.every(product => product.category === 'laptops')).toBe(true);
    expect(service.getProductsByCategory('unknown')).toEqual([]);
  });

  it('returns only discounted products', () => {
    const offers = service.getSpecialOffers();
    expect(offers.length).toBe(8);
    expect(offers.every(product => product.discount > 0)).toBe(true);
  });

  it('calculates the assignment example: JOD 1000 minus 20% = JOD 800', () => {
    const product = service.getProductById(1)!;
    expect(service.getFinalPrice(product)).toBe(800);
    expect(service.getFinalPrice({ ...product, discount: 0 })).toBe(1000);
  });
});
