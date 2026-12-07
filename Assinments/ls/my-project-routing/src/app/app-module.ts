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
import { ServiceList } from './service-list/service-list';
import { ServiceCount } from './service-count/service-count';
import { CartAdd } from './cart-add/cart-add';
import { ObservableDemo } from './observable-demo/observable-demo';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { CartBadge } from './cart-badge/cart-badge';

@NgModule({
  declarations: [
    App,
    Home,
    About,
    Products,
    ProductDetails,
    Login,
    NotFound,
    ServiceList,
    ServiceCount,
    CartAdd,
    CartBadge,
    ObservableDemo,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(withFetch()),
  ],
  bootstrap: [App]
})
export class AppModule { }
