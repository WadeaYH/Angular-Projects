import { Component, Input } from '@angular/core';
import { ProductService } from '../../services/product.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/router";
const _c0 = (a0, a1, a2) => ({ "available-card": a0, "unavailable-card": a1, "offer-card": a2 });
const _c1 = a0 => ["/products", a0];
const _c2 = a0 => ({ "big-discount": a0 });
function ProductCard_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 3);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "percent");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(4, _c2, ctx_r0.product.discount >= 0.2));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" Special offer \u00B7 ", i0.ɵɵpipeBind1(2, 2, ctx_r0.product.discount), " off ");
} }
function ProductCard_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8)(1, "s");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(3, 1, ctx_r0.product.price, "JOD", "code", "1.2-2"));
} }
function ProductCard_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1, "\u25CF Available");
    i0.ɵɵelementEnd();
} }
function ProductCard_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, "\u25CF Out of Stock");
    i0.ɵɵelementEnd();
} }
export class ProductCard {
    productService;
    product;
    constructor(productService) {
        this.productService = productService;
    }
    static ɵfac = function ProductCard_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ProductCard)(i0.ɵɵdirectiveInject(ProductService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProductCard, selectors: [["app-product-card"]], inputs: { product: "product" }, standalone: false, decls: 28, vars: 38, consts: [[1, "product-card", 3, "ngClass"], [1, "product-image"], ["width", "220", "height", "160", "loading", "lazy", 3, "src", "alt"], [1, "discount-badge", 3, "ngClass"], [1, "card-body"], [1, "eyebrow"], [1, "description"], [1, "price"], [1, "muted"], [1, "stock", "in-stock"], [1, "stock", "out-of-stock"], [1, "button", "secondary", 3, "routerLink"], ["aria-hidden", "true"]], template: function ProductCard_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "article", 0)(1, "div", 1);
            i0.ɵɵelement(2, "img", 2);
            i0.ɵɵconditionalCreate(3, ProductCard_Conditional_3_Template, 3, 6, "span", 3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "div", 4)(5, "p", 5);
            i0.ɵɵtext(6);
            i0.ɵɵpipe(7, "titlecase");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "h3");
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "uppercase");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "p", 6);
            i0.ɵɵtext(12);
            i0.ɵɵpipe(13, "slice");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p", 7);
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(17, ProductCard_Conditional_17_Template, 4, 6, "p", 8);
            i0.ɵɵelementStart(18, "p", 8);
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "percent");
            i0.ɵɵpipe(21, "number");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(22, ProductCard_Conditional_22_Template, 2, 0, "p", 9)(23, ProductCard_Conditional_23_Template, 2, 0, "p", 10);
            i0.ɵɵelementStart(24, "a", 11);
            i0.ɵɵtext(25, "View Details ");
            i0.ɵɵelementStart(26, "span", 12);
            i0.ɵɵtext(27, "\u2192");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction3(32, _c0, ctx.product.isAvailable, !ctx.product.isAvailable, ctx.product.discount > 0));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("src", ctx.product.image)("alt", ctx.product.name);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.product.discount > 0 ? 3 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 14, ctx.product.category));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 16, ctx.product.name));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind3(13, 18, ctx.product.description, 0, 85), "", ctx.product.description.length > 85 ? "\u2026" : "");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(16, 22, ctx.productService.getFinalPrice(ctx.product), "JOD", "code", "1.2-2"));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.product.discount > 0 ? 17 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate2("Discount: ", i0.ɵɵpipeBind1(20, 27, ctx.product.discount), " \u00B7 Save JOD ", i0.ɵɵpipeBind2(21, 29, ctx.product.price * ctx.product.discount, "1.2-2"));
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.product.isAvailable ? 22 : 23);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(36, _c1, ctx.product.id));
        } }, dependencies: [i1.NgClass, i2.RouterLink, i1.UpperCasePipe, i1.SlicePipe, i1.DecimalPipe, i1.PercentPipe, i1.TitleCasePipe, i1.CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProductCard, [{
        type: Component,
        args: [{ selector: 'app-product-card', standalone: false, template: "<article class=\"product-card\" [ngClass]=\"{\n  'available-card': product.isAvailable,\n  'unavailable-card': !product.isAvailable,\n  'offer-card': product.discount > 0\n}\">\n  <div class=\"product-image\">\n    <img [src]=\"product.image\" [alt]=\"product.name\" width=\"220\" height=\"160\" loading=\"lazy\">\n    @if (product.discount > 0) {\n      <span class=\"discount-badge\" [ngClass]=\"{ 'big-discount': product.discount >= 0.20 }\">\n        Special offer \u00B7 {{ product.discount | percent }} off\n      </span>\n    }\n  </div>\n  <div class=\"card-body\">\n    <p class=\"eyebrow\">{{ product.category | titlecase }}</p>\n    <h3>{{ product.name | uppercase }}</h3>\n    <p class=\"description\">{{ product.description | slice:0:85 }}{{ product.description.length > 85 ? '\u2026' : '' }}</p>\n    <p class=\"price\">{{ productService.getFinalPrice(product) | currency:'JOD':'code':'1.2-2' }}</p>\n    @if (product.discount > 0) {\n      <p class=\"muted\"><s>{{ product.price | currency:'JOD':'code':'1.2-2' }}</s></p>\n    }\n    <p class=\"muted\">Discount: {{ product.discount | percent }} \u00B7 Save JOD {{ product.price * product.discount | number:'1.2-2' }}</p>\n    @if (product.isAvailable) {\n      <p class=\"stock in-stock\">\u25CF Available</p>\n    } @else {\n      <p class=\"stock out-of-stock\">\u25CF Out of Stock</p>\n    }\n    <a class=\"button secondary\" [routerLink]=\"['/products', product.id]\">View Details <span aria-hidden=\"true\">\u2192</span></a>\n  </div>\n</article>\n" }]
    }], () => [{ type: ProductService }], { product: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProductCard, { className: "ProductCard", filePath: "app/components/product-card/product-card.ts", lineNumber: 10 }); })();
