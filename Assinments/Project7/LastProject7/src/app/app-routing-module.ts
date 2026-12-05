import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { SpecialOffers } from './pages/special-offers/special-offers';
import { NotFound } from './pages/not-found/not-found';

const routes: Routes = [
  { path: '', component: Home, title: 'Home | ElectroShop' },
  { path: 'products', component: Products, title: 'Products | ElectroShop' },
  { path: 'products/:id', component: ProductDetails, title: 'Product Details | ElectroShop' },
  { path: 'categories', component: Categories, title: 'Categories | ElectroShop' },
  { path: 'special-offers', component: SpecialOffers, title: 'Special Offers | ElectroShop' },
  { path: '**', component: NotFound, title: 'Page Not Found | ElectroShop' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
