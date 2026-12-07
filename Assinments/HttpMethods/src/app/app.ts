import { Component, OnInit, signal } from '@angular/core';
import { ProductService, Product } from './product.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
})
export class App implements OnInit {
  products = signal<Product[]>([]);

  name = '';
  price = 0;

  editId = signal('');
  editName = '';
  editPrice = 0;
  editInStock = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  // GET
  getProducts(): void {
    this.productService.getProducts().subscribe(data => this.products.set(data));
  }

  // POST
  addProduct(): void {
    const product = { name: this.name, price: this.price, inStock: true };
    this.productService.addProduct(product).subscribe(() => {
      this.name = '';
      this.price = 0;
      this.getProducts();
    });
  }

  startEdit(product: Product): void {
    this.editId.set(product.id);
    this.editName = product.name;
    this.editPrice = product.price;
    this.editInStock = product.inStock;
  }

  cancelEdit(): void {
    this.editId.set('');
  }

  // PUT
  replaceProduct(): void {
    const product = { name: this.editName, price: this.editPrice, inStock: this.editInStock };
    this.productService.replaceProduct(this.editId(), product).subscribe(() => {
      this.editId.set('');
      this.getProducts();
    });
  }

  // PATCH
  changeStock(product: Product): void {
    this.productService.updateStock(product.id, !product.inStock).subscribe(() => this.getProducts());
  }

  // DELETE
  deleteProduct(id: string): void {
    this.productService.deleteProduct(id).subscribe(() => this.getProducts());
  }
}
