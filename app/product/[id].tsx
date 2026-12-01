import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetails() {
  const { id } =
    useLocalSearchParams();

  const { addToCart } =
    useCart();

  const { addToWishlist } =
    useWishlist();

  const product =
    products.find(
      (item) =>
        item.id === id
    );

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>
          Product Not Found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
    >
      <Image
        source={{
          uri: product.image,
        }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          ₹{product.price}
        </Text>

        <Text
          style={styles.description}
        >
          {product.description}
        </Text>

        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() =>
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image:
                product.image,
            })
          }
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Add To Cart
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={
            styles.wishlistBtn
          }
          onPress={() =>
            addToWishlist({
              id: product.id,
              name: product.name,
              price:
                product.price,
              image:
                product.image,
            })
          }
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Add To Wishlist
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#0F172A",
    },

    image: {
      width: "100%",
      height: 350,
    },

    content: {
      backgroundColor:
        "#fff",
      marginTop: -30,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      padding: 25,
      minHeight: 500,
    },

    title: {
      fontSize: 28,
      fontWeight: "800",
    },

    price: {
      fontSize: 24,
      color: "#2563EB",
      marginTop: 10,
      fontWeight: "700",
    },

    description: {
      marginTop: 20,
      lineHeight: 24,
      color: "#475569",
    },

    cartBtn: {
      backgroundColor:
        "#2563EB",
      height: 55,
      borderRadius: 15,
      justifyContent:
        "center",
      alignItems: "center",
      marginTop: 30,
    },

    wishlistBtn: {
      backgroundColor:
        "#0F172A",
      height: 55,
      borderRadius: 15,
      justifyContent:
        "center",
      alignItems: "center",
      marginTop: 15,
    },

    buttonText: {
      color: "#fff",
      fontWeight: "700",
    },

    center: {
      flex: 1,
      justifyContent:
        "center",
      alignItems: "center",
    },
  });