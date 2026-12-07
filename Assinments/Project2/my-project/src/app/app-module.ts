import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CoffeeCard } from './coffee-card/coffee-card';
import { Products } from './products/products';
import { HeaderComponent } from './header-component/header-component';
import { NavbarComponent } from './navbar-component/navbar-component';
import { ProductListComponent } from './product-list-component/product-list-component';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { FooterComponent } from './footer-component/footer-component';
import { TestComp } from './test-comp/test-comp';
import { BetaComp } from './beta-comp/beta-comp';
import { ShoppingCartComponent } from './shopping-cart-component/shopping-cart-component';
import { DirectiveSub } from './directive-sub/directive-sub';
import { FormsModule } from '@angular/forms';
import { ProductNavBar } from './product-nav-bar/product-nav-bar';
import { ProductCard } from './product-card/product-card';
import { HomeComponent } from './home-component/home-component';
import { ProductsPageComponent } from './products-page-component/products-page-component';
import { CategoriesComponent } from './categories-component/categories-component';
import { ProductDetailsPageComponent } from './product-details-page-component/product-details-page-component';
import { NotFoundComponent } from './not-found-component/not-found-component';
import { AddProductComponent } from './add-product-component/add-product-component';

@NgModule({
  declarations: [
    App,
    HeaderComponent,
    NavbarComponent,
    ProductListComponent,
    ProductDetailsComponent,
    FooterComponent,
    TestComp,
    BetaComp,
    ShoppingCartComponent,
    DirectiveSub,
    ProductNavBar,
    ProductCard,
    HomeComponent,
    ProductsPageComponent,
    CategoriesComponent,
    ProductDetailsPageComponent,
    NotFoundComponent,
    AddProductComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, CoffeeCard, Products, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
