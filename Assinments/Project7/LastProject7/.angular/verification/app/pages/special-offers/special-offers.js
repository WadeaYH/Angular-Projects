import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../components/product-card/product-card";
import * as i3 from "@angular/common";
const _forTrack0 = ($index, $item) => $item.id;
function SpecialOffers_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 2)(1, "h2");
    i0.ɵɵtext(2, "No offers right now");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Check back soon for new discounts.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "a", 3);
    i0.ɵɵtext(6, "Explore Products");
    i0.ɵɵelementEnd()();
} }
function SpecialOffers_Conditional_8_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-product-card", 6);
} if (rf & 2) {
    const product_r1 = ctx.$implicit;
    i0.ɵɵproperty("product", product_r1);
} }
function SpecialOffers_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "slice");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 5);
    i0.ɵɵrepeaterCreate(4, SpecialOffers_Conditional_8_For_5_Template, 1, 1, "app-product-card", 6, _forTrack0);
    i0.ɵɵpipe(6, "slice");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("Showing ", i0.ɵɵpipeBind3(2, 2, ctx_r1.offers, 0, 6).length, " of ", ctx_r1.offers.length, " discounted products");
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(i0.ɵɵpipeBind3(6, 6, ctx_r1.offers, 0, 6));
} }
export class SpecialOffers {
    offers;
    constructor(productService) {
        this.offers = productService.getSpecialOffers();
    }
    static ɵfac = function SpecialOffers_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || SpecialOffers)(i0.ɵɵdirectiveInject(ProductService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SpecialOffers, selectors: [["app-special-offers"]], standalone: false, decls: 9, vars: 1, consts: [[1, "hero", "offers-hero"], [1, "eyebrow"], [1, "empty-state"], ["routerLink", "/products", 1, "button"], [1, "results-count"], [1, "product-grid"], [3, "product"]], template: function SpecialOffers_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "GREAT TECH. BETTER PRICES.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Special Offers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Discover our first six discounted products, with final prices calculated for you.");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(7, SpecialOffers_Conditional_7_Template, 7, 0, "div", 2)(8, SpecialOffers_Conditional_8_Template, 7, 10);
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵconditional(ctx.offers.length === 0 ? 7 : 8);
        } }, dependencies: [i1.RouterLink, i2.ProductCard, i3.SlicePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SpecialOffers, [{
        type: Component,
        args: [{ selector: 'app-special-offers', standalone: false, template: "<section class=\"hero offers-hero\"><p class=\"eyebrow\">GREAT TECH. BETTER PRICES.</p><h1>Special Offers</h1><p>Discover our first six discounted products, with final prices calculated for you.</p></section>\n@if (offers.length === 0) {\n  <div class=\"empty-state\"><h2>No offers right now</h2><p>Check back soon for new discounts.</p><a class=\"button\" routerLink=\"/products\">Explore Products</a></div>\n} @else {\n  <p class=\"results-count\">Showing {{ (offers | slice:0:6).length }} of {{ offers.length }} discounted products</p>\n  <div class=\"product-grid\">\n    @for (product of offers | slice:0:6; track product.id) {\n      <app-product-card [product]=\"product\" />\n    }\n  </div>\n}\n" }]
    }], () => [{ type: ProductService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SpecialOffers, { className: "SpecialOffers", filePath: "app/pages/special-offers/special-offers.ts", lineNumber: 6 }); })();
