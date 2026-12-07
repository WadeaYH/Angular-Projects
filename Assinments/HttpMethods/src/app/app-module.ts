import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { App } from './app';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, FormsModule],
  // Makes HttpClient available to ProductService.
  providers: [provideHttpClient(withFetch())],
  bootstrap: [App],
})
export class AppModule {}
