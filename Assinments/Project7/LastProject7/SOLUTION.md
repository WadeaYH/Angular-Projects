# ElectroShop — Angular Day 7

## Run the project

Open a terminal in this folder (`LastProject7`), then run:

```powershell
npm start
```

Open the address Angular prints, normally `http://localhost:4200`.
The existing dependencies are already in `node_modules`. If you move the project
without that folder, run `npm ci` first.

To build or run the automated tests:

```powershell
npm run build
npm test -- --watch=false
```

## Read the code in this order

1. `src/app/models/product.ts`: defines the type of each product property.
2. `src/app/services/product.service.ts`: stores all 12 products and contains simple methods to find and filter them.
3. `src/app/app-routing-module.ts`: connects each URL to its page.
4. `src/app/components/product-card/`: one reusable card shared by the listing pages.
5. `src/app/pages/`: each page has a short TypeScript file and its own template.
6. `src/styles.css`: shared layout, product colors, and mobile styles.

The project keeps its original **NgModule** structure. There is no backend,
external API, shopping cart, or extra library because the assignment does not need one.
Product images are local SVG illustrations, so no image service is required.

## Pages and requirements

| Page | URL | What it demonstrates |
| --- | --- | --- |
| Home | `/` | Welcome heading, first four products using `slice`, product statistics |
| Products | `/products` | All products using `@for`; availability using `@if` / `@else` |
| Categories | `/categories` | Category counts, click filtering, selected `ngClass`, messages using `@switch`, empty state |
| Product Details | `/products/1` | `ActivatedRoute` parameter, service lookup, original and final prices |
| Special Offers | `/special-offers` | Filter discounted products, show first six using `slice`, empty state |
| Not Found | Any unknown URL | Wildcard route and a link home |

An unknown product ID, such as `/products/999`, shows a separate friendly
product-not-found message with a link back to the catalog.
The detail page stores its selected product in a small Angular `signal`, so the
template updates when navigation changes only the product ID.

## Pipes

The reusable product card is part of Home, Products, Categories, and Special Offers.

| Pipe | Example | Purpose |
| --- | --- | --- |
| UpperCasePipe | `product.name \| uppercase` | Uppercase catalog product names |
| TitleCasePipe | `product.category \| titlecase` | Readable categories and headings |
| SlicePipe | `products \| slice:0:4` | Featured products and shortened descriptions |
| CurrencyPipe | `product.price \| currency:'JOD':'code':'1.2-2'` | Prices in JOD with exactly two decimal places |
| PercentPipe | `product.discount \| percent` | Display a fraction as a percentage |
| DecimalPipe | `product.price * product.discount \| number:'1.2-2'` | Savings with two decimal places |

## Discounts

Store discounts as fractions: `0.20` means `20%`, not `20`.

```typescript
getFinalPrice(product: Product): number {
  return product.price * (1 - product.discount);
}
```

For product 1:

```text
Original price: JOD 1,000.00
Discount:      20%
Savings:       JOD 200.00
Final price:   JOD 800.00
```

`ngClass` changes the card's bottom border for availability, highlights discounted
cards, and gives discounts of 20% or more a different badge color.
Out-of-stock products can still be viewed, as requested by the assignment.

## Data and manual checks

The initial dataset has **12 products**, **9 available products**, **8 discounted
products**, and **5 categories**.

1. Visit Home: verify the three counts and four featured cards.
2. Visit Products: verify 12 cards, uppercase names, and both availability states.
3. Visit Categories: click each category and check the count and selection color.
4. Open product 1: verify the final price is JOD 800.00.
5. Visit Special Offers: verify six discounted cards are displayed.
6. Open `/products/999` and `/unknown`: verify the two not-found messages.

The empty-category and empty-offers branches are also covered by the included tests.

## Server rendering

The original starter includes Angular SSR. Its catch-all server route uses
`RenderMode.Server` instead of prerendering every route, so parameterized product
URLs do not require a separate list of prerender parameters.

## Verification performed

- Angular compilation passed for the app and test sources.
- Direct checks passed for product counts, filtering, invalid IDs, discount
  calculations, and the existence of every local product image.
- Compiled Angular components were exercised in jsdom: featured/catalog/offer
  counts, category clicks, category messages, empty states, parameter changes,
  the JOD 800.00 example, invalid product IDs, and the wildcard route all passed.
- The regular `ng build` and `ng test` commands were attempted, but their bundler
  could not scan parent folders outside the folder shared with Replit Desktop.
  This is a sandbox permission limitation, not a passing production build.
  Run the commands above in your own terminal for the normal build and test run.
