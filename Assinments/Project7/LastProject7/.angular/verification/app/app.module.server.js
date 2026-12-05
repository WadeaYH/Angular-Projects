import { NgModule } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { App } from './app';
import { AppModule } from './app-module';
import { serverRoutes } from './app.routes.server';
import * as i0 from "@angular/core";
export class AppServerModule {
    static ɵfac = function AppServerModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppServerModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: AppServerModule, bootstrap: [App] });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ providers: [provideServerRendering(withRoutes(serverRoutes))], imports: [AppModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppServerModule, [{
        type: NgModule,
        args: [{
                imports: [AppModule],
                providers: [provideServerRendering(withRoutes(serverRoutes))],
                bootstrap: [App],
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(AppServerModule, { imports: [AppModule] }); })();
