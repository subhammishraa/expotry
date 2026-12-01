import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { router } from "expo-router";

import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { addToCart } = useCart();

  const [search, setSearch] =
    useState("");

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("All");

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === "All"
          ? true
          : product.category ===
            selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.title}>
            ShopHub
          </Text>

          <TextInput
            placeholder="Search products..."
            style={styles.search}
            value={search}
            onChangeText={setSearch}
          />

          <Text style={styles.heading}>
            Categories
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
          >
            {categories.map(
              (item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.categoryChip,
                    selectedCategory ===
                      item &&
                      styles.activeChip,
                  ]}
                  onPress={() =>
                    setSelectedCategory(
                      item
                    )
                  }
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory ===
                        item &&
                        styles.activeText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </ScrollView>

          <Text style={styles.heading}>
            Products
          </Text>

          <View style={styles.grid}>
            {filteredProducts.map(
              (item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onPress={() =>
                    router.push(
                      `/product/${item.id}` as any
                    )
                  }
                  onAddToCart={() =>
                    addToCart({
                      id: item.id,
                      name:
                        item.name,
                      price:
                        item.price,
                      image:
                        item.image,
                    })
                  }
                />
              )
            )}
          </View>

          {filteredProducts.length ===
            0 && (
            <Text
              style={
                styles.noProducts
              }
            >
              No products found
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#0F172A",
    },

    content: {
      padding: 20,
      paddingTop: 60,
    },

    title: {
      color: "#fff",
      fontSize: 32,
      fontWeight: "800",
      marginBottom: 20,
    },

    search: {
      backgroundColor:
        "#fff",
      borderRadius: 15,
      paddingHorizontal: 15,
      height: 55,
      marginBottom: 20,
    },

    heading: {
      color: "#fff",
      fontSize: 22,
      fontWeight: "700",
      marginBottom: 15,
      marginTop: 15,
    },

    categoryChip: {
      backgroundColor:
        "#2563EB",
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderRadius: 20,
      marginRight: 10,
    },

    activeChip: {
      backgroundColor:
        "#F59E0B",
    },

    categoryText: {
      color: "#fff",
      fontWeight: "600",
    },

    activeText: {
      color: "#fff",
      fontWeight: "700",
    },

    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent:
        "space-between",
    },

    noProducts: {
      color: "#fff",
      textAlign: "center",
      marginTop: 30,
      fontSize: 16,
    },
  });