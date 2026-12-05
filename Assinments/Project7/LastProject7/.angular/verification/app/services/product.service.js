import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class ProductService {
    products = [
        { id: 1, name: 'gaming laptop', description: 'A powerful laptop with dedicated graphics, a fast processor, and a bright display for work and gaming.', price: 1000, category: 'laptops', image: 'images/laptop.svg', isAvailable: true, discount: 0.20 },
        { id: 2, name: 'everyday smartphone', description: 'Stay connected with an all-day battery, sharp camera, and a smooth display in a lightweight design.', price: 350, category: 'smartphones', image: 'images/phone.svg', isAvailable: true, discount: 0.10 },
        { id: 3, name: 'wireless headphones', description: 'Comfortable wireless headphones with clear audio and soft ear cushions for music, calls, and study.', price: 75, category: 'accessories', image: 'images/headphones.svg', isAvailable: true, discount: 0.15 },
        { id: 4, name: 'gaming controller', description: 'An ergonomic wireless controller with responsive buttons and precise sticks for your favorite games.', price: 45, category: 'gaming', image: 'images/controller.svg', isAvailable: false, discount: 0 },
        { id: 5, name: 'ultrabook laptop', description: 'A slim laptop with a long battery life and fast storage, ideal for students and everyday productivity.', price: 750, category: 'laptops', image: 'images/laptop.svg', isAvailable: true, discount: 0 },
        { id: 6, name: 'pro smartphone', description: 'Capture detailed photos and multitask smoothly with a premium camera system and generous storage.', price: 650, category: 'smartphones', image: 'images/phone.svg', isAvailable: false, discount: 0.25 },
        { id: 7, name: 'bluetooth headphones', description: 'Enjoy your playlists anywhere with lightweight headphones and easy Bluetooth pairing.', price: 40, category: 'accessories', image: 'images/headphones.svg', isAvailable: true, discount: 0 },
        { id: 8, name: 'pro gaming controller', description: 'A customizable gaming controller with textured grips and extra buttons for competitive play.', price: 85, category: 'gaming', image: 'images/controller.svg', isAvailable: true, discount: 0.20 },
        { id: 9, name: 'smart air purifier', description: 'Keep your room fresh with quiet air filtration, simple controls, and an energy-saving mode.', price: 120, category: 'home appliances', image: 'images/appliance.svg', isAvailable: true, discount: 0.10 },
        { id: 10, name: 'compact air purifier', description: 'A compact air purifier designed for desks and small rooms, with a washable pre-filter and quiet fan.', price: 80, category: 'home appliances', image: 'images/appliance.svg', isAvailable: false, discount: 0 },
        { id: 11, name: 'student laptop', description: 'An affordable laptop for online classes, writing assignments, web browsing, and daily learning.', price: 450, category: 'laptops', image: 'images/laptop.svg', isAvailable: true, discount: 0.05 },
        { id: 12, name: 'studio headphones', description: 'Listen to every detail with comfortable over-ear headphones designed for focused listening.', price: 95, category: 'accessories', image: 'images/headphones.svg', isAvailable: true, discount: 0.30 },
    ];
    getProducts() {
        return this.products;
    }
    getProductById(id) {
        return this.products.find(product => product.id === id);
    }
    getCategories() {
        return [...new Set(this.products.map(product => product.category))];
    }
    getProductsByCategory(category) {
        return this.products.filter(product => product.category === category);
    }
    getSpecialOffers() {
        return this.products.filter(product => product.discount > 0);
    }
    getFinalPrice(product) {
        return product.price * (1 - product.discount);
    }
    static ɵfac = function ProductService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ProductService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ProductService, factory: ProductService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProductService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
