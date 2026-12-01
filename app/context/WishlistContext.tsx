import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type WishlistContextType = {
  wishlist: Product[];
  addToWishlist: (
    product: Product
  ) => void;
  removeFromWishlist: (
    id: string
  ) => void;
};

const WishlistContext =
  createContext<WishlistContextType | null>(
    null
  );

export const WishlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wishlist, setWishlist] =
    useState<Product[]>([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  const loadWishlist = async () => {
    const data =
      await AsyncStorage.getItem(
        "wishlist"
      );

    if (data) {
      setWishlist(JSON.parse(data));
    }
  };

  const addToWishlist = (
    product: Product
  ) => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (!exists) {
      setWishlist((prev) => [
        ...prev,
        product,
      ]);
    }
  };

  const removeFromWishlist = (
    id: string
  ) => {
    setWishlist((prev) =>
      prev.filter(
        (item) => item.id !== id
      )
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context =
    useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
};