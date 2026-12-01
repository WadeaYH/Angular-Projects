import { Component, OnInit, signal } from '@angular/core';

export interface Category{
  name: string;
  description: string;
}

@Component({
  selector: 'app-categories-component',
  standalone: false,
  styleUrl: './categories-component.css',
  templateUrl: './categories-component.html',
})
export class CategoriesComponent implements OnInit {

  isLoading = signal(true);

  categories = signal<Category[]>([]);

  ngOnInit(){
    setTimeout(() => {
      this.categories.set([
        {name: "All Products", description: "Browse everything in the store."},
        {name: "Electronics", description: "Laptops, phones, tablets and monitors."},
        {name: "Accessories", description: "Headphones, watches, keyboards and mice."},
      ]);
      this.isLoading.set(false);
    }, 1500);
  }

}
