import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function Banner() {
  return (
    <View style={styles.container}>
      <Text style={styles.sale}>
        Summer Sale
      </Text>

      <Text style={styles.discount}>
        Up to 50% OFF
      </Text>

      <Text style={styles.text}>
        Shop your favourite brands today
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#2563EB",
    padding: 25,
    borderRadius: 25,
    marginBottom: 20,
  },

  sale: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  discount: {
    color: "#DBEAFE",
    fontSize: 18,
    marginTop: 5,
  },

  text: {
    color: "#E0E7FF",
    marginTop: 10,
  },
});