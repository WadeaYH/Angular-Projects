import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SignalsDemo } from './signals-demo/signals-demo';
import { ParentComp } from './parent-comp/parent-comp';
import { ChildComp } from './child-comp/child-comp';

@NgModule({
  declarations: [
    App,
    SignalsDemo,
    ParentComp,
    ChildComp,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
  ],
  bootstrap: [App]
})
export class AppModule { }
