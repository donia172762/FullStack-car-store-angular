Car Store
# AutoMarket - Angular Car Store
AutoMarket is a single-page e-commerce application built with Angular. The application allows users to browse a premium collection of cars, filter cars by brand, view car details, add cars to a shopping cart, update quantities, remove items, complete a checkout form, and view an order confirmation page.
## Project Features
- View a list of available cars
- Filter cars by brand
- View detailed information for each car
- Add cars to the shopping cart
- Select product quantity
- Update cart item quantities
- Remove items from the shopping cart
- View the total cart cost
- Complete a checkout form with validation
- View an order confirmation page after checkout
- View purchased cars in the confirmation page
- Cart data is saved using localStorage
- Single-page navigation using Angular Router
## Technologies Used
- Angular
- TypeScript
- HTML
- CSS
- Angular Router
- Angular Forms
- Angular HttpClient
- RxJS
- localStorage
## Project Structure
```text
src/app
├── components
│   ├── header
│   ├── product-list
│   ├── product-item
│   ├── product-detail
│   ├── cart
│   └── confirmation
├── models
│   ├── product.ts
│   └── cart-item.ts
├── services
│   ├── product.ts
│   └── cart.ts
├── app.routes.ts
├── app.config.ts
├── app.html
└── app.ts

Main Components

Header Component

Displays the application navigation links and the cart badge.

Product List Component

Displays all available cars and allows users to filter cars by brand.

Product Item Component

Displays a single car card with image, name, price, quantity selector, Add to Cart button, and View Details link.

Product Detail Component

Displays detailed information about a selected car, including image, name, brand, year, color, description, price, and Add to Cart functionality.

Cart Component

Displays all selected cars in the shopping cart. Users can update quantities, remove cars, view the total cost, and submit the checkout form.

Confirmation Component

Displays the order confirmation message, order total, and purchased cars after checkout.

Models

Product

The Product model defines the structure of each car in the store.

export interface Product {
  id: number;
  name: string;
  brand: string;
  year: number;
  price: number;
  color: string;
  url: string;
  description: string;
}

CartItem

The CartItem model stores a product with its selected quantity.

import { Product } from './product';
export interface CartItem {
  product: Product;
  quantity: number;
}

Services

ProductService

The ProductService uses Angular HttpClient to fetch car data from the data.json file.

CartService

The CartService manages shopping cart data across the application. It handles adding items, removing items, updating quantities, calculating totals, clearing the cart, and saving cart data in localStorage.

Routing

The application uses Angular Router to navigate between pages without reloading the browser.

Main routes:

export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: Cart },
  { path: 'confirmation', component: Confirmation }
];

Installation Instructions

To install the project dependencies, run:

npm install

Running the Application

To start the development server, run:

ng serve

Or run the project on port 3000:

ng serve --port 3000

Then open the application in the browser:

http://localhost:3000

Data Source

The application reads car data from:

public/data.json

Each product includes an id, name, brand, year, price, color, image URL, and description.

Form Validation

The checkout form includes validation for:

* Full name: required and minimum 3 characters
* Address: required and minimum 6 characters
* Payment card: required and between 8 and 16 characters

The Complete Order button is disabled until the form is valid.

How to Use the Application

1. Open the home page.
2. Browse the available cars.
3. Filter cars by brand if needed.
4. Click View Details to see more information about a car.
5. Select a quantity and click Add to Cart.
6. Open the Cart page.
7. Update quantities or remove cars if needed.
8. Fill in the checkout form.
9. Submit the form to complete the order.
10. View the order confirmation page.

Author

Developed as part of the Angular Fundamentals final project.

