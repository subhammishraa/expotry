import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { router } from "expo-router";

import {
  useCart,
} from "./context/CartContext";

import {
  useOrders,
} from "./context/OrderContext";

import {
  useAddress,
} from "./context/AddressContext";

export default function Checkout() {
  const {
    cart,
    clearCart,
  } = useCart();

  const {
    addOrder,
  } = useOrders();

  const {
    address,
  } = useAddress();

  if (!address) {
    return (
      <View
        style={
          styles.container
        }
      >
        <Text
          style={
            styles.title
          }
        >
          No Address Added
        </Text>

        <TouchableOpacity
          style={
            styles.button
          }
          onPress={() =>
            router.push(
              "/address" as any
            )
          }
        >
          <Text
            style={
              styles.buttonText
            }
          >
            Add Address
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const subtotal =
    cart.reduce(
      (sum, item) =>
        sum +
        item.price *
          item.quantity,
      0
    );

  const shipping = 99;

  const finalTotal =
    subtotal + shipping;

  const placeOrder = () => {
  const orderId =
    Date.now().toString();

  addOrder({
    id: orderId,

    date:
      new Date().toLocaleDateString(),

    total:
      finalTotal,

    customerName:
      address.name,

    customerPhone:
      address.phone,

    customerAddress:
      address.address,

    items: cart,
  });

  clearCart();

  Alert.alert(
    "Order Successfully Placed 🎉",
    `Order ID: #${orderId}`
  );

  router.replace(
    "/orders" as any
  );
};

  return (
    <View
      style={
        styles.container
      }
    >
      <Text
        style={styles.title}
      >
        Checkout
      </Text>

      <View
        style={styles.card}
      >
        <Text
          style={
            styles.cardTitle
          }
        >
          Customer Details
        </Text>

        <Text>
          Name:
          {" "}
          {address.name}
        </Text>

        <Text>
          Phone:
          {" "}
          {address.phone}
        </Text>

        <Text>
          Address:
        </Text>

        <Text>
          {
            address.address
          }
        </Text>
      </View>

      <View
        style={styles.card}
      >
        <Text>
          Subtotal:
          ₹{subtotal}
        </Text>

        <Text>
          Shipping:
          ₹99
        </Text>

        <Text
          style={
            styles.total
          }
        >
          Total:
          ₹{finalTotal}
        </Text>
      </View>

      <TouchableOpacity
        style={
          styles.button
        }
        onPress={
          placeOrder
        }
      >
        <Text
          style={
            styles.buttonText
          }
        >
          Place Order
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F8FAFC",
      padding: 20,
      paddingTop: 60,
    },

    title: {
      fontSize: 30,
      fontWeight: "800",
      marginBottom: 20,
    },

    card: {
      backgroundColor:
        "#fff",
      padding: 20,
      borderRadius: 20,
      marginBottom: 20,
    },

    cardTitle: {
      fontWeight: "700",
      marginBottom: 10,
      fontSize: 18,
    },

    total: {
      fontWeight: "800",
      fontSize: 22,
      marginTop: 15,
    },

    button: {
      backgroundColor:
        "#2563EB",
      height: 55,
      borderRadius: 15,
      justifyContent:
        "center",
      alignItems: "center",
      marginTop: 10,
    },

    buttonText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 18,
    },
  });