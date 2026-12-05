import { Component } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
export class NotFound {
    static ɵfac = function NotFound_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NotFound)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NotFound, selectors: [["app-not-found"]], standalone: false, decls: 9, vars: 0, consts: [[1, "empty-state"], [1, "eyebrow"], ["routerLink", "/", 1, "button"]], template: function NotFound_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "404 \u00B7 PAGE NOT FOUND");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "This page doesn't exist.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Let's get you back to something worth exploring.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "a", 2);
            i0.ɵɵtext(8, "Back to Home");
            i0.ɵɵelementEnd()();
        } }, dependencies: [i1.RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NotFound, [{
        type: Component,
        args: [{
                selector: 'app-not-found',
                standalone: false,
                template: `<section class="empty-state"><p class="eyebrow">404 · PAGE NOT FOUND</p><h1>This page doesn't exist.</h1><p>Let's get you back to something worth exploring.</p><a class="button" routerLink="/">Back to Home</a></section>`,
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NotFound, { className: "NotFound", filePath: "app/pages/not-found/not-found.ts", lineNumber: 8 }); })();
