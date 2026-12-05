import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: false,
  template: `<section class="empty-state"><p class="eyebrow">404 · PAGE NOT FOUND</p><h1>This page doesn't exist.</h1><p>Let's get you back to something worth exploring.</p><a class="button" routerLink="/">Back to Home</a></section>`,
})
export class NotFound {}
