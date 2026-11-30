import { Component } from '@angular/core';

export interface Product{
  id: number;
  name: string;
  price: number;
  category: string;
  isAvailable: boolean;
  discount: number;
  image: string;
}

@Component({
  selector: 'app-product-list-component',
  standalone: false,
  styleUrl: './product-list-component.css',
  templateUrl: './product-list-component.html',
})
export class ProductListComponent {

  products: Product[] = [
    {id: 1, name: "Laptop", price: 850, category: "Electronics", isAvailable: true, discount: 15, image: "https://placehold.co/150x150?text=Laptop"},
    {id: 2, name: "Smartphone", price: 450, category: "Electronics", isAvailable: true, discount: 0, image: "https://placehold.co/150x150?text=Smartphone"},
    {id: 3, name: "Headphones", price: 120, category: "Accessories", isAvailable: false, discount: 10, image: "https://placehold.co/150x150?text=Headphones"},
    {id: 4, name: "Smart Watch", price: 180, category: "Accessories", isAvailable: true, discount: 20, image: "https://placehold.co/150x150?text=Smart+Watch"},
    {id: 5, name: "Tablet", price: 300, category: "Electronics", isAvailable: false, discount: 5, image: "https://placehold.co/150x150?text=Tablet"},
    {id: 6, name: "Keyboard", price: 65, category: "Accessories", isAvailable: true, discount: 0, image: "https://placehold.co/150x150?text=Keyboard"},
    {id: 7, name: "Gaming Mouse", price: 45, category: "Accessories", isAvailable: true, discount: 10, image: "https://placehold.co/150x150?text=Gaming+Mouse"},
    {id: 8, name: "Monitor", price: 220, category: "Electronics", isAvailable: false, discount: 0, image: "https://placehold.co/150x150?text=Monitor"},
  ];

  orderStatus: string = "Pending";

  selectedCategory: string = "All Products";

}
