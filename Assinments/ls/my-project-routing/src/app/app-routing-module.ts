import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { Home } from './home/home';
import { About } from './about/about';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Login } from './login/login';
import { NotFound } from './not-found/not-found';
import { ServiceList } from './service-list/service-list';
import { ObservableDemo } from './observable-demo/observable-demo';

const routes: Routes = [
  { path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  { path: 'home', 
    component: Home
  },

  { path: 'about', 
    component: About 
  },

  { path: 'products', 
    component: Products 
  },

  { path: 'products/:id', 
    component: ProductDetails 
  },

  { path: 'login', 
    component: Login 
  },

  { path: 'services',
    component: ServiceList
  },

  { path: 'observable',
    component: ObservableDemo
  },

  { path: '**',
    component: NotFound 
  },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
