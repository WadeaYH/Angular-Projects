import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductNavBar } from './product-nav-bar';

describe('ProductNavBar', () => {
  let component: ProductNavBar;
  let fixture: ComponentFixture<ProductNavBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductNavBar],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductNavBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
