import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Service()
export class ProductService {

  products: Product[] = [
    {id: 1, name: "Laptop", description: "High-performance laptop", price: 850, category: "Electronics", image: "https://placehold.co/150x150?text=Laptop", isAvailable: true, discount: 15},
    {id: 2, name: "Smartphone", description: "Latest smartphone", price: 450, category: "Electronics", image: "https://placehold.co/150x150?text=Smartphone", isAvailable: true, discount: 0},
    {id: 3, name: "Headphones", description: "Wireless headphones", price: 120, category: "Accessories", image: "https://placehold.co/150x150?text=Headphones", isAvailable: false, discount: 10},
    {id: 4, name: "Smart Watch", description: "Smart fitness watch", price: 180, category: "Accessories", image: "https://placehold.co/150x150?text=Smart+Watch", isAvailable: true, discount: 20},
    {id: 5, name: "Tablet", description: "10 inch tablet", price: 300, category: "Electronics", image: "https://placehold.co/150x150?text=Tablet", isAvailable: false, discount: 5},
    {id: 6, name: "Keyboard", description: "Mechanical keyboard", price: 65, category: "Accessories", image: "https://placehold.co/150x150?text=Keyboard", isAvailable: true, discount: 0},
    {id: 7, name: "Gaming Mouse", description: "RGB gaming mouse", price: 45, category: "Accessories", image: "https://placehold.co/150x150?text=Gaming+Mouse", isAvailable: true, discount: 10},
    {id: 8, name: "Monitor", description: "27 inch monitor", price: 220, category: "Electronics", image: "https://placehold.co/150x150?text=Monitor", isAvailable: false, discount: 0},
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    for(let i = 0; i < this.products.length; i++){
      if(this.products[i].id == id){
        return this.products[i];
      }
    }
    return undefined;
  }

  addProduct(product: Product){
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product){
    for(let i = 0; i < this.products.length; i++){
      if(this.products[i].id == id){
        this.products[i] = updatedProduct;
      }
    }
  }

  deleteProduct(id: number){
    let newList: Product[] = [];
    for(let i = 0; i < this.products.length; i++){
      if(this.products[i].id != id){
        newList.push(this.products[i]);
      }
    }
    this.products = newList;
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): Observable<{total: number, available: number}> {
    let available = 0;
    for(let i = 0; i < this.products.length; i++){
      if(this.products[i].isAvailable){
        available++;
      }
    }
    return of({total: this.products.length, available: available});
  }

}
