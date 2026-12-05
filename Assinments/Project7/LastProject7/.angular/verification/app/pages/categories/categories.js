import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "../../components/product-card/product-card";
const _c0 = a0 => ({ "selected": a0 });
const _forTrack0 = ($index, $item) => $item.id;
function Categories_For_9_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 7);
    i0.ɵɵlistener("click", function Categories_For_9_Template_button_click_0_listener() { const category_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.selectCategory(category_r2)); });
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "titlecase");
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const category_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(6, _c0, ctx_r2.selectedCategory === category_r2));
    i0.ɵɵattribute("aria-pressed", ctx_r2.selectedCategory === category_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(2, 4, category_r2), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("(", ctx_r2.getCategoryCount(category_r2), ")");
} }
function Categories_Case_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Find the right laptop for work, study, and play.");
    i0.ɵɵelementEnd();
} }
function Categories_Case_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Explore our latest smartphones and stay connected.");
    i0.ɵɵelementEnd();
} }
function Categories_Case_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Discover gaming products.");
    i0.ɵɵelementEnd();
} }
function Categories_Case_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Find accessories for your devices.");
    i0.ɵɵelementEnd();
} }
function Categories_Case_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Explore home appliances.");
    i0.ɵɵelementEnd();
} }
function Categories_Case_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Explore our latest electronic devices.");
    i0.ɵɵelementEnd();
} }
function Categories_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 5)(1, "h2");
    i0.ɵɵtext(2, "No products yet");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "No products are available in this category.");
    i0.ɵɵelementEnd()();
} }
function Categories_Conditional_21_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-product-card", 8);
} if (rf & 2) {
    const product_r4 = ctx.$implicit;
    i0.ɵɵproperty("product", product_r4);
} }
function Categories_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 6);
    i0.ɵɵrepeaterCreate(1, Categories_Conditional_21_For_2_Template, 1, 1, "app-product-card", 8, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r2.products);
} }
export class Categories {
    productService;
    categories;
    selectedCategory;
    products = [];
    constructor(productService) {
        this.productService = productService;
        this.categories = productService.getCategories();
        this.selectedCategory = this.categories[0] ?? '';
        this.selectCategory(this.selectedCategory);
    }
    selectCategory(category) {
        this.selectedCategory = category;
        this.products = this.productService.getProductsByCategory(category);
    }
    getCategoryCount(category) {
        return this.productService.getProductsByCategory(category).length;
    }
    static ɵfac = function Categories_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || Categories)(i0.ɵɵdirectiveInject(ProductService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Categories, selectors: [["app-categories"]], standalone: false, decls: 22, vars: 5, consts: [[1, "page-heading"], [1, "eyebrow"], ["aria-label", "Product categories", 1, "category-list"], ["type", "button", 1, "category-button", 3, "ngClass"], ["aria-live", "polite", 1, "category-message"], [1, "empty-state"], [1, "product-grid"], ["type", "button", 1, "category-button", 3, "click", "ngClass"], [3, "product"]], template: function Categories_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "SHOP YOUR WAY");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Explore by Category");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Choose a category to find exactly what you need.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 2);
            i0.ɵɵrepeaterCreate(8, Categories_For_9_Template, 5, 8, "button", 3, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "section", 4)(11, "h2");
            i0.ɵɵtext(12);
            i0.ɵɵpipe(13, "titlecase");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(14, Categories_Case_14_Template, 2, 0, "p")(15, Categories_Case_15_Template, 2, 0, "p")(16, Categories_Case_16_Template, 2, 0, "p")(17, Categories_Case_17_Template, 2, 0, "p")(18, Categories_Case_18_Template, 2, 0, "p")(19, Categories_Case_19_Template, 2, 0, "p");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(20, Categories_Conditional_20_Template, 5, 0, "div", 5)(21, Categories_Conditional_21_Template, 3, 0, "div", 6);
        } if (rf & 2) {
            let tmp_2_0;
            i0.ɵɵadvance(8);
            i0.ɵɵrepeater(ctx.categories);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(13, 3, ctx.selectedCategory));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional((tmp_2_0 = ctx.selectedCategory) === "laptops" ? 14 : tmp_2_0 === "smartphones" ? 15 : tmp_2_0 === "gaming" ? 16 : tmp_2_0 === "accessories" ? 17 : tmp_2_0 === "home appliances" ? 18 : 19);
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.products.length === 0 ? 20 : 21);
        } }, dependencies: [i1.NgClass, i2.ProductCard, i1.TitleCasePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Categories, [{
        type: Component,
        args: [{ selector: 'app-categories', standalone: false, template: "<section class=\"page-heading\"><p class=\"eyebrow\">SHOP YOUR WAY</p><h1>Explore by Category</h1><p>Choose a category to find exactly what you need.</p></section>\n<div class=\"category-list\" aria-label=\"Product categories\">\n  @for (category of categories; track category) {\n    <button type=\"button\" class=\"category-button\" [ngClass]=\"{ 'selected': selectedCategory === category }\" [attr.aria-pressed]=\"selectedCategory === category\" (click)=\"selectCategory(category)\">\n      {{ category | titlecase }} <span>({{ getCategoryCount(category) }})</span>\n    </button>\n  }\n</div>\n<section class=\"category-message\" aria-live=\"polite\">\n  <h2>{{ selectedCategory | titlecase }}</h2>\n  @switch (selectedCategory) {\n    @case ('laptops') { <p>Find the right laptop for work, study, and play.</p> }\n    @case ('smartphones') { <p>Explore our latest smartphones and stay connected.</p> }\n    @case ('gaming') { <p>Discover gaming products.</p> }\n    @case ('accessories') { <p>Find accessories for your devices.</p> }\n    @case ('home appliances') { <p>Explore home appliances.</p> }\n    @default { <p>Explore our latest electronic devices.</p> }\n  }\n</section>\n@if (products.length === 0) {\n  <div class=\"empty-state\"><h2>No products yet</h2><p>No products are available in this category.</p></div>\n} @else {\n  <div class=\"product-grid\">\n    @for (product of products; track product.id) {\n      <app-product-card [product]=\"product\" />\n    }\n  </div>\n}\n" }]
    }], () => [{ type: ProductService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Categories, { className: "Categories", filePath: "app/pages/categories/categories.ts", lineNumber: 6 }); })();
