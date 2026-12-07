# Quick HTTP presentation

## Run
```text
npm start
```
Open http://localhost:4200. No local API server is needed.

## API
```text
https://6b151a5aaa93651fbc362725.mockapi.io/Product
```
Use the full resource URL, including the capital P in Product.
IDs returned by this endpoint are strings, such as `"1"`.

## Present these files
```text
src/app/
  app.ts              One component
  app.html            Two inputs, buttons, product list
  product.service.ts  HTTP methods and product types
  app-module.ts       Configure HttpClient and forms
```

## Demo order
1. GET Products: fetch data.
2. Enter name and price, then POST Add.
3. PUT: send all editable fields with price +5.
4. DELETE: remove a sample product.

These actions change the data stored in your MockAPI project.

## PATCH limitation
This endpoint's browser CORS policy allows GET, POST, PUT, DELETE, and OPTIONS,
but not PATCH. The PATCH button is disabled to avoid a failed presentation demo.
The service keeps the PATCH example for learning.

To demonstrate PATCH locally instead:
1. Set baseUrl in product.service.ts to `http://localhost:3000` and change
   `/Product` to `/products` in each service method.
2. Start `npm run api`.
3. Replace the disabled PATCH button with:
   `<button type="button" (click)="changeStock(product)">PATCH: toggle stock</button>`
4. The local db.json currently uses numeric IDs; change the Product.id type and
   the ID parameters in the service and component to `number` for that dataset.

## Quick explanations
- REST API: resource URLs plus HTTP operations.
- HTTP: client sends a request; server returns a response.
- GET reads, POST creates, PUT replaces, PATCH changes part, DELETE removes.
- Request: method + URL + headers + optional body.
- Response: status + headers + optional body, commonly JSON.
- JSON example: `{"name":"Mouse","price":15,"inStock":true}`.
- MockAPI is a hosted fake backend for learning and prototyping.
- HttpClient is configured with `provideHttpClient(withFetch())`.
- Service returns an Observable; component subscribes and displays data with `@for`.
- After writes, GET refreshes the list.

Browser Developer Tools > Network shows the actual requests and responses.
