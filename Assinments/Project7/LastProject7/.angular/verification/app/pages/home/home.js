import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../components/product-card/product-card";
import * as i3 from "@angular/common";
const _forTrack0 = ($index, $item) => $item.id;
function Home_For_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-product-card", 8);
} if (rf & 2) {
    const product_r1 = ctx.$implicit;
    i0.ɵɵproperty("product", product_r1);
} }
export class Home {
    heading = 'welcome to electroshop';
    products;
    constructor(productService) {
        this.products = productService.getProducts();
    }
    get availableCount() {
        return this.products.filter(product => product.isAvailable).length;
    }
    get discountedCount() {
        return this.products.filter(product => product.discount > 0).length;
    }
    static ɵfac = function Home_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || Home)(i0.ɵɵdirectiveInject(ProductService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Home, selectors: [["app-home"]], standalone: false, decls: 41, vars: 10, consts: [[1, "hero"], [1, "eyebrow"], ["routerLink", "/products", 1, "button"], ["routerLink", "/special-offers", 1, "text-link"], ["aria-label", "Shopping statistics", 1, "stats"], [1, "section-heading"], ["routerLink", "/products"], [1, "product-grid"], [3, "product"]], template: function Home_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "YOUR NEXT UPGRADE STARTS HERE");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵpipe(5, "titlecase");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Discover electronics for work, play, and everyday life. Explore our products and find your next favorite at a great price.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "a", 2);
            i0.ɵɵtext(9, "Explore Products \u2192");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "a", 3);
            i0.ɵɵtext(11, "See Special Offers");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "section", 4)(13, "div")(14, "strong");
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "span");
            i0.ɵɵtext(17, "Total products");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "div")(19, "strong");
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "span");
            i0.ɵɵtext(22, "Available products");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "div")(24, "strong");
            i0.ɵɵtext(25);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "span");
            i0.ɵɵtext(27, "Discounted products");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(28, "section")(29, "div", 5)(30, "div")(31, "p", 1);
            i0.ɵɵtext(32, "HANDPICKED FOR YOU");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "h2");
            i0.ɵɵtext(34, "Featured Products");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(35, "a", 6);
            i0.ɵɵtext(36, "View all products \u2192");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(37, "div", 7);
            i0.ɵɵrepeaterCreate(38, Home_For_39_Template, 1, 1, "app-product-card", 8, _forTrack0);
            i0.ɵɵpipe(40, "slice");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 4, ctx.heading));
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate(ctx.products.length);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.availableCount);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.discountedCount);
            i0.ɵɵadvance(13);
            i0.ɵɵrepeater(i0.ɵɵpipeBind3(40, 6, ctx.products, 0, 4));
        } }, dependencies: [i1.RouterLink, i2.ProductCard, i3.SlicePipe, i3.TitleCasePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Home, [{
        type: Component,
        args: [{ selector: 'app-home', standalone: false, template: "<section class=\"hero\">\n  <p class=\"eyebrow\">YOUR NEXT UPGRADE STARTS HERE</p>\n  <h1>{{ heading | titlecase }}</h1>\n  <p>Discover electronics for work, play, and everyday life. Explore our products and find your next favorite at a great price.</p>\n  <a class=\"button\" routerLink=\"/products\">Explore Products \u2192</a>\n  <a class=\"text-link\" routerLink=\"/special-offers\">See Special Offers</a>\n</section>\n<section class=\"stats\" aria-label=\"Shopping statistics\">\n  <div><strong>{{ products.length }}</strong><span>Total products</span></div>\n  <div><strong>{{ availableCount }}</strong><span>Available products</span></div>\n  <div><strong>{{ discountedCount }}</strong><span>Discounted products</span></div>\n</section>\n<section>\n  <div class=\"section-heading\"><div><p class=\"eyebrow\">HANDPICKED FOR YOU</p><h2>Featured Products</h2></div><a routerLink=\"/products\">View all products \u2192</a></div>\n  <div class=\"product-grid\">\n    @for (product of products | slice:0:4; track product.id) {\n      <app-product-card [product]=\"product\" />\n    }\n  </div>\n</section>\n" }]
    }], () => [{ type: ProductService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Home, { className: "Home", filePath: "app/pages/home/home.ts", lineNumber: 6 }); })();
