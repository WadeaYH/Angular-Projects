import { Component } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const _c0 = () => ({ exact: true });
export class App {
    static ɵfac = function App_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || App)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], standalone: false, decls: 19, vars: 2, consts: [[1, "site-header"], ["aria-label", "Main navigation", 1, "container", "navigation"], ["routerLink", "/", 1, "brand"], [1, "nav-links"], ["routerLink", "/", "routerLinkActive", "active", 3, "routerLinkActiveOptions"], ["routerLink", "/products", "routerLinkActive", "active"], ["routerLink", "/categories", "routerLinkActive", "active"], ["routerLink", "/special-offers", "routerLinkActive", "active"], [1, "container"], [1, "container", "footer"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header", 0)(1, "nav", 1)(2, "a", 2);
            i0.ɵɵtext(3, "Electro");
            i0.ɵɵelementStart(4, "span");
            i0.ɵɵtext(5, "Shop");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "div", 3)(7, "a", 4);
            i0.ɵɵtext(8, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "a", 5);
            i0.ɵɵtext(10, "Products");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "a", 6);
            i0.ɵɵtext(12, "Categories");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "a", 7);
            i0.ɵɵtext(14, "Special Offers");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(15, "main", 8);
            i0.ɵɵelement(16, "router-outlet");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "footer", 9);
            i0.ɵɵtext(18, "ElectroShop \u00B7 Smart technology. Simple shopping. \u00B7 Prices in JOD");
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("routerLinkActiveOptions", i0.ɵɵpureFunction0(1, _c0));
        } }, dependencies: [i1.RouterOutlet, i1.RouterLink, i1.RouterLinkActive], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ selector: 'app-root', standalone: false, template: "<header class=\"site-header\">\n  <nav class=\"container navigation\" aria-label=\"Main navigation\">\n    <a class=\"brand\" routerLink=\"/\">Electro<span>Shop</span></a>\n    <div class=\"nav-links\">\n      <a routerLink=\"/\" routerLinkActive=\"active\" [routerLinkActiveOptions]=\"{ exact: true }\">Home</a>\n      <a routerLink=\"/products\" routerLinkActive=\"active\">Products</a>\n      <a routerLink=\"/categories\" routerLinkActive=\"active\">Categories</a>\n      <a routerLink=\"/special-offers\" routerLinkActive=\"active\">Special Offers</a>\n    </div>\n  </nav>\n</header>\n<main class=\"container\">\n  <router-outlet />\n</main>\n<footer class=\"container footer\">ElectroShop \u00B7 Smart technology. Simple shopping. \u00B7 Prices in JOD</footer>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "app/app.ts", lineNumber: 9 }); })();
