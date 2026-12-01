# ShopHub – E-commerce Mobile App

ShopHub is a mobile e-commerce application built with **React Native, Expo SDK 54, TypeScript, and Expo Router**. It provides a shopping experience with product browsing, category filtering, product details, a cart, wishlist, saved delivery address, checkout, and order history.

> **Project status:** This is a frontend-focused project with locally stored app data. The current login screen is a UI/navigation flow only; it does not authenticate users against a backend. Orders are recorded locally and checkout does not process real payments.

## Features

- **Product browsing:** View a product catalogue with product images, descriptions, prices, and categories.
- **Search and category filters:** Search products by name and filter by category.
- **Product details:** Open an individual product screen.
- **Shopping cart:** Add products, change quantities, remove items, and view the cart total.
- **Wishlist:** Save products for later and remove them from the wishlist.
- **Delivery address:** Add and save a customer's name, phone number, and delivery address.
- **Checkout:** Review customer/address details, subtotal, shipping charge, and final total before placing an order.
- **Order history:** Generate an order ID and view locally saved order details.
- **Local persistence:** AsyncStorage is used to retain cart, wishlist, address, and order data on the device.
- **Bottom-tab navigation:** Home, Wishlist, Cart, Orders, and Profile.

## Tech stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile UI |
| Expo SDK 54 | Development and build tooling |
| TypeScript | Typed application code |
| Expo Router | File-based navigation and routing |
| React Context API | Shared cart, wishlist, address, and order state |
| AsyncStorage | Local on-device data persistence |
| `@expo/vector-icons` | Tab-bar icons |

## Project structure

```text
myapp/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Bottom-tab navigation
│   │   ├── home.tsx          # Product listing, search, categories
│   │   ├── wishlist.tsx      # Saved products
│   │   ├── cart.tsx          # Cart and quantity controls
│   │   ├── orders.tsx        # Order history
│   │   └── profile.tsx       # Profile screen
│   ├── components/
│   │   ├── Banner.tsx
│   │   ├── CategoryCard.tsx
│   │   ├── Header.tsx
│   │   ├── ProductCard.tsx
│   │   └── SearchBar.tsx
│   ├── context/
│   │   ├── AddressContext.tsx
│   │   ├── CartContext.tsx
│   │   ├── OrderContext.tsx
│   │   └── WishlistContext.tsx
│   ├── data/
│   │   ├── categories.ts
│   │   └── products.ts
│   ├── product/
│   │   └── [id].tsx          # Dynamic product details route
│   ├── _layout.tsx           # Root layout and providers
│   ├── index.tsx             # Entry screen
│   ├── login.tsx             # Login UI
│   ├── address.tsx            # Delivery address form
│   └── checkout.tsx           # Checkout and order placement
├── assets/                    # App images, icons, splash assets
├── app.json                   # Expo app configuration
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- Expo Go on a physical device, or an Android/iOS simulator

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/myapp.git
cd myapp
```

Replace `YOUR_USERNAME` with your GitHub username and use the repository URL for your project.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the Expo development server

```bash
npx expo start
```

Then:
- Scan the QR code with Expo Go where supported.
- Press `a` to open an Android emulator.
- Press `i` to open an iOS simulator (macOS required).
- Press `w` to run the web version if the project's web dependencies/configuration support it.

Useful scripts:

```bash
npm start       # Start Expo
npm run android # Start on Android
npm run ios     # Start on iOS
npm run web     # Start web
npm run lint    # Run Expo lint
```

## How the app works

1. Browse products on the Home tab.
2. Search by product name or select a category.
3. Open a product to view its details.
4. Add products to the cart or wishlist.
5. Adjust quantities or remove products in the cart.
6. Save delivery details from the address screen.
7. Continue to checkout and place an order.
8. View the generated order and its details in Order History.

Cart, wishlist, address, and order information are stored locally with AsyncStorage. Clearing app data or uninstalling the app may remove this locally stored information.

## Important notes and limitations

- **Authentication:** The login screen currently demonstrates the UI/navigation flow; no real account creation, password validation, or server-side authentication is configured.
- **Backend:** No remote API or database is configured in this project.
- **Payments:** Checkout records an order locally; it does not charge a payment method.
- **Shipping:** The checkout screen currently applies a fixed shipping charge of **₹99**.
- **Product images:** Product catalogue images are loaded from remote image URLs, so an internet connection is needed to load them.
- **Data scope:** AsyncStorage data belongs to the local app installation/device; it is not synchronised between users or devices.

## Future improvements

- Add secure user authentication and account management.
- Connect a backend API and database for products, users, addresses, and orders.
- Integrate a payment gateway and real order confirmation.
- Add server-side inventory and order status tracking.
- Add input validation, error handling, and automated tests.
- Add pagination and product sorting/filtering.

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push the branch: `git push origin feature/your-feature`.
5. Open a Pull Request.

## License

MIT license distributing or reusing this project under an open-source license.

---

Made with React Native and Expo.
