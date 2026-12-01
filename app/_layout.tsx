import { Stack } from "expo-router";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrderProvider } from "./context/OrderContext";
import { AddressProvider } from "./context/AddressContext";

export default function RootLayout() {
  return (
    <WishlistProvider>
      <CartProvider>
        <OrderProvider>
          <AddressProvider>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            />
          </AddressProvider>
        </OrderProvider>
      </CartProvider>
    </WishlistProvider>
  );
}