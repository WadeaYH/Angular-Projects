import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { SpecialOffers } from './pages/special-offers/special-offers';
import { NotFound } from './pages/not-found/not-found';
import { ProductCard } from './components/product-card/product-card';
import * as i0 from "@angular/core";
export class AppModule {
    static ɵfac = function AppModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: AppModule, bootstrap: [App] });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ providers: [
            provideBrowserGlobalErrorListeners(),
            provideClientHydration(),
        ], imports: [BrowserModule,
            AppRoutingModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppModule, [{
        type: NgModule,
        args: [{
                declarations: [
                    App, Home, Products, Categories, ProductDetails, SpecialOffers, NotFound, ProductCard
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
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(AppModule, { declarations: [App, Home, Products, Categories, ProductDetails, SpecialOffers, NotFound, ProductCard], imports: [BrowserModule,
        AppRoutingModule] }); })();
