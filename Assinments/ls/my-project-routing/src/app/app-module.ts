import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { About } from './about/about';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Login } from './login/login';
import { NotFound } from './not-found/not-found';

@NgModule({
  declarations: [
    App,
    Home,
    About,
    Products,
    ProductDetails,
    Login,
    NotFound,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
  ],
  bootstrap: [App]
})
export class AppModule { }
