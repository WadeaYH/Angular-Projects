import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import * as i0 from "@angular/core";
import * as i1 from "../../components/product-card/product-card";
const _forTrack0 = ($index, $item) => $item.id;
function Products_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-product-card", 3);
} if (rf & 2) {
    const product_r1 = ctx.$implicit;
    i0.ɵɵproperty("product", product_r1);
} }
export class Products {
    products;
    constructor(productService) {
        this.products = productService.getProducts();
    }
    static ɵfac = function Products_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || Products)(i0.ɵɵdirectiveInject(ProductService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Products, selectors: [["app-products"]], standalone: false, decls: 10, vars: 1, consts: [[1, "page-heading"], [1, "eyebrow"], [1, "product-grid"], [3, "product"]], template: function Products_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "FIND YOUR NEXT FAVORITE");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Our Products");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 2);
            i0.ɵɵrepeaterCreate(8, Products_For_9_Template, 1, 1, "app-product-card", 3, _forTrack0);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1("Explore all ", ctx.products.length, " products. Clear prices, honest discounts, and something for everyone.");
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.products);
        } }, dependencies: [i1.ProductCard], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Products, [{
        type: Component,
        args: [{ selector: 'app-products', standalone: false, template: "<section class=\"page-heading\"><p class=\"eyebrow\">FIND YOUR NEXT FAVORITE</p><h1>Our Products</h1><p>Explore all {{ products.length }} products. Clear prices, honest discounts, and something for everyone.</p></section>\n<div class=\"product-grid\">\n  @for (product of products; track product.id) {\n    <app-product-card [product]=\"product\" />\n  }\n</div>\n" }]
    }], () => [{ type: ProductService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Products, { className: "Products", filePath: "app/pages/products/products.ts", lineNumber: 6 }); })();
