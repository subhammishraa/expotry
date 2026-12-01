import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useWishlist } from "../context/WishlistContext";

type ProductProps = {
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  onPress: () => void;
  onAddToCart?: () => void;
};

export default function ProductCard({
  item,
  onPress,
  onAddToCart,
}: ProductProps) {
  const {
    wishlist,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const isWishlisted =
    wishlist.find(
      (p) => p.id === item.id
    ) !== undefined;

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <TouchableOpacity
        style={styles.wishlistBtn}
        onPress={toggleWishlist}
      >
        <Ionicons
          name={
            isWishlisted
              ? "heart"
              : "heart-outline"
          }
          size={22}
          color="#EF4444"
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          numberOfLines={2}
          style={styles.name}
        >
          {item.name}
        </Text>

        <Text style={styles.price}>
          ₹{item.price}
        </Text>

        <TouchableOpacity
          style={styles.cartBtn}
          onPress={onAddToCart}
        >
          <Text style={styles.cartText}>
            Add To Cart
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 16,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 160,
  },

  wishlistBtn: {
    position: "absolute",
    right: 10,
    top: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
  },

  content: {
    padding: 12,
  },

  name: {
    fontWeight: "700",
    fontSize: 15,
    color: "#0F172A",
  },

  price: {
    marginTop: 6,
    color: "#2563EB",
    fontSize: 18,
    fontWeight: "bold",
  },

  cartBtn: {
    marginTop: 10,
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    fontWeight: "600",
  },
});