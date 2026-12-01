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

import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cart.reduce(
    (sum, item) =>
      sum +
      item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        My Cart
      </Text>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>
            🛒
          </Text>

          <Text style={styles.emptyText}>
            Cart is Empty
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) =>
              item.id
            }
            renderItem={({ item }) => (
              <View style={styles.card}>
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

                  <View
                    style={
                      styles.quantityRow
                    }
                  >
                    <TouchableOpacity
                      style={
                        styles.qtyBtn
                      }
                      onPress={() =>
                        decreaseQuantity(
                          item.id
                        )
                      }
                    >
                      <Text>
                        -
                      </Text>
                    </TouchableOpacity>

                    <Text
                      style={
                        styles.qtyText
                      }
                    >
                      {
                        item.quantity
                      }
                    </Text>

                    <TouchableOpacity
                      style={
                        styles.qtyBtn
                      }
                      onPress={() =>
                        increaseQuantity(
                          item.id
                        )
                      }
                    >
                      <Text>
                        +
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() =>
                    removeFromCart(
                      item.id
                    )
                  }
                >
                  <Text
                    style={
                      styles.remove
                    }
                  >
                    Remove
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <View style={styles.footer}>
            <Text style={styles.total}>
              Total: ₹{total}
            </Text>

            <TouchableOpacity
              style={
                styles.checkoutBtn
              }
              onPress={() =>
                router.push(
                  "/checkout" as any
                )
              }
            >
              <Text
                style={
                  styles.checkoutText
                }
              >
                Checkout
              </Text>
            </TouchableOpacity>
          </View>
        </>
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
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 10,
    borderRadius: 15,
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 15,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
  },

  price: {
    color: "#2563EB",
    marginTop: 5,
    fontWeight: "bold",
  },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    marginHorizontal: 15,
    fontWeight: "700",
  },

  remove: {
    color: "#EF4444",
    fontWeight: "700",
  },

  footer: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopWidth: 1,
    borderColor: "#E2E8F0",
  },

  total: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 15,
  },

  checkoutBtn: {
    backgroundColor: "#2563EB",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
});