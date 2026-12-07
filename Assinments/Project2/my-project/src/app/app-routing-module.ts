import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { ProductsPageComponent } from './products-page-component/products-page-component';
import { CategoriesComponent } from './categories-component/categories-component';
import { ProductDetailsPageComponent } from './product-details-page-component/product-details-page-component';
import { NotFoundComponent } from './not-found-component/not-found-component';
import { AddProductComponent } from './add-product-component/add-product-component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsPageComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'products/:id', component: ProductDetailsPageComponent },
  { path: 'add-product', component: AddProductComponent },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
