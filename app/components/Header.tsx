import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        ShopEase
      </Text>

      <Text style={styles.subtitle}>
        Discover Premium Products
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  logo: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "800",
  },

  subtitle: {
    color: "#CBD5E1",
    marginTop: 4,
  },
});