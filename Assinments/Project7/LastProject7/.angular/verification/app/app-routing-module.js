import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { SpecialOffers } from './pages/special-offers/special-offers';
import { NotFound } from './pages/not-found/not-found';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const routes = [
    { path: '', component: Home, title: 'Home | ElectroShop' },
    { path: 'products', component: Products, title: 'Products | ElectroShop' },
    { path: 'products/:id', component: ProductDetails, title: 'Product Details | ElectroShop' },
    { path: 'categories', component: Categories, title: 'Categories | ElectroShop' },
    { path: 'special-offers', component: SpecialOffers, title: 'Special Offers | ElectroShop' },
    { path: '**', component: NotFound, title: 'Page Not Found | ElectroShop' },
];
export class AppRoutingModule {
    static ɵfac = function AppRoutingModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppRoutingModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: AppRoutingModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [RouterModule.forRoot(routes), RouterModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppRoutingModule, [{
        type: NgModule,
        args: [{
                imports: [RouterModule.forRoot(routes)],
                exports: [RouterModule]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(AppRoutingModule, { imports: [i1.RouterModule], exports: [RouterModule] }); })();
