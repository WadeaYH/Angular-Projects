import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({ selector: 'app-categories', standalone: false, templateUrl: './categories.html' })
export class Categories {
  categories: string[];
  selectedCategory: string;
  products: Product[] = [];

  constructor(public productService: ProductService) {
    this.categories = productService.getCategories();
    this.selectedCategory = this.categories[0] ?? '';
    this.selectCategory(this.selectedCategory);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.products = this.productService.getProductsByCategory(category);
  }

  getCategoryCount(category: string): number {
    return this.productService.getProductsByCategory(category).length;
  }
}
