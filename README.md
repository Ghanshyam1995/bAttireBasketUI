# bAttire Basket - Kids Wear eCommerce Website

A comprehensive eCommerce website for kids' fashion built with Angular 19 and Tailwind CSS.

## Features

### Pages
- **Splash Screen**: Initial loading screen with smooth animations
- **Login/Signup**: Secure authentication with form validation
- **Home/Dashboard**: Customizable dashboard with:
  - Hero Slider
  - Special Deals
  - Featured Products (configurable rows: 1 or 2)
  - Recently Viewed Products (configurable rows: 1 or 2)
  - Customer Reviews/Testimonials (configurable rows: 1 or 2)
- **Products Page**: 
  - Advanced filtering (category, price range, search, brand, size, color)
  - Sorting options (price, name, rating, newest)
  - Pagination
  - Search functionality
- **Product Detail**: 
  - Image gallery
  - Size and color selection
  - Quantity selector
  - Add to cart/wishlist
  - Related products
- **Cart**: 
  - View cart items
  - Update quantities
  - Remove items
  - Order summary
- **Wishlist**: Manage favorite products
- **Checkout**: Complete checkout flow with shipping and payment
- **Profile**: Manage user profile information
- **Addresses**: Add, edit, delete, and set default addresses
- **Order Status**: View order history and track order status

### Authentication & Security
- JWT-based authentication
- HTTP Interceptor for automatic authorization header injection
- Query parameter encryption using btoa
- Route guards for protected pages
- Token storage in localStorage

### UI/UX Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Skeleton Loaders**: Professional loading states throughout
- **Splash Screen**: Initial loading animation
- **Category Navigation**: Top navigation with category filters
- **Professional Design**: Elegant and modern UI
- **Customizable Dashboard**: Backend-driven dashboard configuration

### Technical Features
- Angular 19 (latest version)
- Standalone components
- Tailwind CSS for styling
- Reactive Forms
- HTTP Client with interceptors
- Router with lazy loading
- TypeScript strict mode

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v10 or higher)
- Angular CLI 19

### Installation

1. Navigate to the project directory:
```bash
cd bAttireBasket
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts       # Authorization header interceptor
│   │   │   └── encrypt-params.interceptor.ts  # Query params encryption
│   │   └── services/
│   │       ├── auth.service.ts          # Authentication service
│   │       ├── cart.service.ts          # Shopping cart service
│   │       ├── dashboard.service.ts     # Dashboard data service
│   │       ├── products.service.ts      # Products service
│   │       └── wishlist.service.ts      # Wishlist service
│   ├── pages/
│   │   ├── splash/                      # Splash screen
│   │   ├── login/                       # Login page
│   │   ├── signup/                      # Signup page
│   │   ├── home/                        # Dashboard/Home page
│   │   ├── products/                    # Products listing with filters
│   │   ├── product-detail/              # Product detail page
│   │   ├── cart/                        # Shopping cart
│   │   ├── wishlist/                    # Wishlist
│   │   ├── checkout/                    # Checkout page
│   │   ├── profile/                     # User profile
│   │   ├── addresses/                   # Address management
│   │   └── order-status/                # Order tracking
│   ├── shared/
│   │   ├── header/                      # Header component
│   │   ├── footer/                      # Footer component
│   │   ├── hero-slider/                 # Hero slider component
│   │   ├── product-card/                # Product card component
│   │   ├── skeleton-loader/            # Skeleton loader component
│   │   ├── loading-spinner/            # Loading spinner
│   │   └── category-nav/               # Category navigation
│   ├── app.component.ts
│   ├── app.config.ts                   # App configuration with HTTP client
│   └── app.routes.ts                    # Route configuration
├── styles.css                           # Global styles with Tailwind
└── index.html
```

## API Integration

The application expects a backend API with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User signup

### Products
- `GET /api/products` - Get products with filters
- `GET /api/products/:id` - Get product details
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/recently-viewed` - Recently viewed products
- `GET /api/categories` - Get categories

### Dashboard
- `GET /api/dashboard` - Get dashboard configuration
- `GET /api/dashboard/hero-slider` - Get hero slides
- `GET /api/dashboard/special-deals` - Get special deals
- `GET /api/dashboard/featured-products` - Get featured products
- `GET /api/dashboard/testimonials` - Get testimonials

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/items/:id` - Update cart item
- `DELETE /api/cart/items/:id` - Remove from cart
- `DELETE /api/cart` - Clear cart

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:id` - Remove from wishlist

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/addresses` - Get addresses
- `POST /api/user/addresses` - Add address
- `PUT /api/user/addresses/:id` - Update address
- `DELETE /api/user/addresses/:id` - Delete address
- `PUT /api/user/addresses/:id/default` - Set default address

### Orders
- `GET /api/orders` - Get orders
- `POST /api/orders` - Create order

## Configuration

### Dashboard Customization
The dashboard configuration comes from the backend API (`/api/dashboard`) and includes:
- Section visibility toggles
- Layout configuration (1 or 2 rows for featured products, recently viewed, testimonials)
- Dynamic content loading

### Query Parameter Encryption
All GET request query parameters are automatically encrypted using `btoa()` through the `encryptParamsInterceptor`.

### Authorization
All authenticated requests automatically include the authorization header with the JWT token through the `authInterceptor`.

## Development

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm test
```

## Notes

- The application uses Angular 19 standalone components
- All components are lazy-loaded for optimal performance
- Tailwind CSS is configured with custom colors for the brand
- The project uses TypeScript strict mode
- All HTTP requests include authentication headers automatically
- Query parameters are encrypted for GET requests

## License

This project is part of the bAttire Basket eCommerce platform.
