import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useWishlist();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Wishlist
      </Text>

      {wishlist.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>
            ❤️
          </Text>

          <Text style={styles.emptyText}>
            No Saved Products
          </Text>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity
                style={styles.row}
                onPress={() =>
                  router.push(
                    `/product/${item.id}` as any
                  )
                }
              >
                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={styles.image}
                />

                <View style={styles.info}>
                  <Text style={styles.name}>
                    {item.name}
                  </Text>

                  <Text style={styles.price}>
                    ₹{item.price}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() =>
                  removeFromWishlist(
                    item.id
                  )
                }
              >
                <Text
                  style={
                    styles.removeText
                  }
                >
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: 60,
  },

  header: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0F172A",
    marginHorizontal: 20,
    marginBottom: 20,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyIcon: {
    fontSize: 50,
  },

  emptyText: {
    marginTop: 15,
    fontSize: 18,
    color: "#64748B",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    padding: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontWeight: "700",
    fontSize: 16,
  },

  price: {
    color: "#2563EB",
    fontWeight: "700",
    marginTop: 5,
  },

  removeBtn: {
    marginTop: 10,
    alignSelf: "flex-end",
  },

  removeText: {
    color: "#EF4444",
    fontWeight: "700",
  },
});