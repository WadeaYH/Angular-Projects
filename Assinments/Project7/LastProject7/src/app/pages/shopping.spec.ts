import { TestBed } from '@angular/core/testing';
import { AppModule } from '../app-module';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { SpecialOffers } from './special-offers/special-offers';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ProductService } from '../services/product.service';
import { vi } from 'vitest';

describe('Shopping pages', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('shows four featured products and correct statistics', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(4);
    const statistics = fixture.nativeElement.querySelector('.stats').textContent;
    expect(statistics).toContain('12');
    expect(statistics).toContain('9');
    expect(statistics).toContain('8');
  });

  it('shows all products, both availability states, and formatted prices', async () => {
    const fixture = TestBed.createComponent(Products);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('app-product-card').length).toBe(12);
    expect(element.querySelectorAll('.in-stock').length).toBe(9);
    expect(element.querySelectorAll('.out-of-stock').length).toBe(3);
    expect(element.textContent).toContain('GAMING LAPTOP');
    expect(element.textContent).toContain('800.00');
    expect(element.textContent).toContain('20%');
  });

  it('changes category when a category button is clicked', async () => {
    const fixture = TestBed.createComponent(Categories);
    await fixture.whenStable();
    const buttons = fixture.nativeElement.querySelectorAll('.category-button');
    expect(buttons.length).toBe(5);
    buttons[3].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selectedCategory).toBe('gaming');
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(2);
    expect(buttons[3].classList.contains('selected')).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Discover gaming products.');
  });

  it('handles an empty category', async () => {
    vi.spyOn(TestBed.inject(ProductService), 'getProductsByCategory').mockReturnValue([]);
    const fixture = TestBed.createComponent(Categories);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No products are available');
  });

  it('limits offers to six', async () => {
    const fixture = TestBed.createComponent(SpecialOffers);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(6);
  });

  it('handles an empty offers list', async () => {
    vi.spyOn(TestBed.inject(ProductService), 'getSpecialOffers').mockReturnValue([]);
    const fixture = TestBed.createComponent(SpecialOffers);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No offers right now');
  });

  it('loads details from the route and handles missing products and pages', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products/1', ProductDetails);
    expect(harness.routeNativeElement?.textContent).toContain('Gaming Laptop');
    expect(harness.routeNativeElement?.querySelector('.final-price')?.textContent).toContain('800.00');
    await harness.navigateByUrl('/products/2', ProductDetails);
    expect(harness.routeNativeElement?.textContent).toContain('Everyday Smartphone');
    await harness.navigateByUrl('/products/999', ProductDetails);
    expect(harness.routeNativeElement?.textContent).toContain("We couldn't find that product.");
    await harness.navigateByUrl('/does-not-exist', NotFound);
    expect(harness.routeNativeElement?.textContent).toContain('404');
    expect(TestBed.inject(Router).url).toBe('/does-not-exist');
  });
});
