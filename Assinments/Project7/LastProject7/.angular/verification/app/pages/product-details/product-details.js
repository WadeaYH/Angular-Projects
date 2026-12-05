import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@angular/common";
function ProductDetails_Conditional_2_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "\u25CF Available");
    i0.ɵɵelementEnd();
} }
function ProductDetails_Conditional_2_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "\u25CF Out of Stock");
    i0.ɵɵelementEnd();
} }
function ProductDetails_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 1)(1, "div", 3);
    i0.ɵɵelement(2, "img", 4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "p", 5);
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h1");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "p", 6);
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "slice");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(13, ProductDetails_Conditional_2_Conditional_13_Template, 2, 0, "p", 7)(14, ProductDetails_Conditional_2_Conditional_14_Template, 2, 0, "p", 8);
    i0.ɵɵelementStart(15, "dl", 9)(16, "div")(17, "dt");
    i0.ɵɵtext(18, "Original Price");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "dd");
    i0.ɵɵtext(20);
    i0.ɵɵpipe(21, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div")(23, "dt");
    i0.ɵɵtext(24, "Discount");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "dd");
    i0.ɵɵtext(26);
    i0.ɵɵpipe(27, "percent");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div")(29, "dt");
    i0.ɵɵtext(30, "You Save");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "dd");
    i0.ɵɵtext(32);
    i0.ɵɵpipe(33, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "div", 10)(35, "dt");
    i0.ɵɵtext(36, "Final Price");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "dd");
    i0.ɵɵtext(38);
    i0.ɵɵpipe(39, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(40, "p", 11);
    i0.ɵɵtext(41, "Final price = original price \u00D7 (1 \u2212 discount).");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "a", 12);
    i0.ɵɵtext(43, "Back to Products");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r1 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("src", item_r1.image)("alt", item_r1.name);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(6, 12, item_r1.category), " \u00B7 Product #", item_r1.id);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 14, item_r1.name));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind3(12, 16, item_r1.description, 0, 300), "", item_r1.description.length > 300 ? "\u2026" : "");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(item_r1.isAvailable ? 13 : 14);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(21, 20, item_r1.price, "JOD", "code", "1.2-2"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 25, item_r1.discount));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1("JOD ", i0.ɵɵpipeBind2(33, 27, item_r1.price * item_r1.discount, "1.2-2"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(39, 30, ctx_r1.productService.getFinalPrice(item_r1), "JOD", "code", "1.2-2"));
} }
function ProductDetails_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 2)(1, "p", 5);
    i0.ɵɵtext(2, "PRODUCT NOT FOUND");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h1");
    i0.ɵɵtext(4, "We couldn't find that product.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "The product ID may be invalid. Explore our catalog instead.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "a", 12);
    i0.ɵɵtext(8, "Back to Products");
    i0.ɵɵelementEnd()();
} }
export class ProductDetails {
    route;
    productService;
    product = signal(undefined, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "product" }] : /* istanbul ignore next */ []));
    routeSubscription;
    constructor(route, productService) {
        this.route = route;
        this.productService = productService;
    }
    ngOnInit() {
        // Subscribe so the product also updates when only the route ID changes.
        this.routeSubscription = this.route.paramMap.subscribe(params => {
            const id = Number(params.get('id'));
            this.product.set(this.productService.getProductById(id));
        });
    }
    ngOnDestroy() {
        this.routeSubscription?.unsubscribe();
    }
    static ɵfac = function ProductDetails_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || ProductDetails)(i0.ɵɵdirectiveInject(ActivatedRoute), i0.ɵɵdirectiveInject(ProductService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProductDetails, selectors: [["app-product-details"]], standalone: false, decls: 4, vars: 1, consts: [["routerLink", "/products", 1, "back-link"], [1, "details"], [1, "empty-state"], [1, "detail-image"], ["width", "440", "height", "320", 3, "src", "alt"], [1, "eyebrow"], [1, "detail-description"], [1, "stock", "in-stock"], [1, "stock", "out-of-stock"], [1, "price-breakdown"], [1, "final-price"], [1, "muted"], ["routerLink", "/products", 1, "button"]], template: function ProductDetails_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "a", 0);
            i0.ɵɵtext(1, "\u2190 Back to Products");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(2, ProductDetails_Conditional_2_Template, 44, 35, "section", 1)(3, ProductDetails_Conditional_3_Template, 9, 0, "section", 2);
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵadvance(2);
            i0.ɵɵconditional((tmp_0_0 = ctx.product()) ? 2 : 3, tmp_0_0);
        } }, dependencies: [i1.RouterLink, i2.SlicePipe, i2.DecimalPipe, i2.PercentPipe, i2.TitleCasePipe, i2.CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProductDetails, [{
        type: Component,
        args: [{ selector: 'app-product-details', standalone: false, template: "<a class=\"back-link\" routerLink=\"/products\">\u2190 Back to Products</a>\n@if (product(); as item) {\n  <section class=\"details\">\n    <div class=\"detail-image\"><img [src]=\"item.image\" [alt]=\"item.name\" width=\"440\" height=\"320\"></div>\n    <div>\n      <p class=\"eyebrow\">{{ item.category | titlecase }} \u00B7 Product #{{ item.id }}</p>\n      <h1>{{ item.name | titlecase }}</h1>\n      <p class=\"detail-description\">{{ item.description | slice:0:300 }}{{ item.description.length > 300 ? '\u2026' : '' }}</p>\n      @if (item.isAvailable) {\n        <p class=\"stock in-stock\">\u25CF Available</p>\n      } @else {\n        <p class=\"stock out-of-stock\">\u25CF Out of Stock</p>\n      }\n      <dl class=\"price-breakdown\">\n        <div><dt>Original Price</dt><dd>{{ item.price | currency:'JOD':'code':'1.2-2' }}</dd></div>\n        <div><dt>Discount</dt><dd>{{ item.discount | percent }}</dd></div>\n        <div><dt>You Save</dt><dd>JOD {{ item.price * item.discount | number:'1.2-2' }}</dd></div>\n        <div class=\"final-price\"><dt>Final Price</dt><dd>{{ productService.getFinalPrice(item) | currency:'JOD':'code':'1.2-2' }}</dd></div>\n      </dl>\n      <p class=\"muted\">Final price = original price \u00D7 (1 \u2212 discount).</p>\n      <a class=\"button\" routerLink=\"/products\">Back to Products</a>\n    </div>\n  </section>\n} @else {\n  <section class=\"empty-state\"><p class=\"eyebrow\">PRODUCT NOT FOUND</p><h1>We couldn't find that product.</h1><p>The product ID may be invalid. Explore our catalog instead.</p><a class=\"button\" routerLink=\"/products\">Back to Products</a></section>\n}\n" }]
    }], () => [{ type: ActivatedRoute }, { type: ProductService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProductDetails, { className: "ProductDetails", filePath: "app/pages/product-details/product-details.ts", lineNumber: 8 }); })();
