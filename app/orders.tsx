import React from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

import {
  useOrders,
} from "./context/OrderContext";

export default function Orders() {
  const { orders } =
    useOrders();

  return (
    <View
      style={
        styles.container
      }
    >
      <Text
        style={styles.title}
      >
        My Orders
      </Text>

      {orders.length === 0 ? (
        <View
          style={
            styles.empty
          }
        >
          <Text>
            No Orders Yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(
            item
          ) => item.id}
          renderItem={({
            item,
          }) => (
            <View
              style={
                styles.card
              }
            >
              <Text
                style={
                  styles.orderId
                }
              >
                Order #
                {item.id}
              </Text>

              <Text
                style={
                  styles.date
                }
              >
                Date:
                {" "}
                {item.date}
              </Text>

              <View
                style={
                  styles.divider
                }
              />

              <Text
                style={
                  styles.heading
                }
              >
                Customer
              </Text>

              <Text>
                {
                  item.customerName
                }
              </Text>

              <Text>
                {
                  item.customerPhone
                }
              </Text>

              <Text>
                {
                  item.customerAddress
                }
              </Text>

              <View
                style={
                  styles.divider
                }
              />

              <Text
                style={
                  styles.heading
                }
              >
                Products
              </Text>

              {item.items.map(
                (
                  product,
                  index
                ) => (
                  <Text
                    key={
                      index
                    }
                  >
                    •
                    {" "}
                    {
                      product.name
                    }
                    {" "}
                    ×
                    {" "}
                    {
                      product.quantity
                    }
                  </Text>
                )
              )}

              <Text
                style={
                  styles.total
                }
              >
                Total:
                ₹
                {
                  item.total
                }
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#F8FAFC",
      paddingTop: 60,
      paddingHorizontal: 20,
    },

    title: {
      fontSize: 30,
      fontWeight: "800",
      marginBottom: 20,
    },

    empty: {
      flex: 1,
      justifyContent:
        "center",
      alignItems:
        "center",
    },

    card: {
      backgroundColor:
        "#fff",
      padding: 20,
      borderRadius: 15,
      marginBottom: 15,
    },

    orderId: {
      fontSize: 18,
      fontWeight: "700",
    },

    date: {
      color: "#64748B",
      marginTop: 5,
    },

    heading: {
      fontWeight: "700",
      marginBottom: 8,
      fontSize: 16,
    },

    divider: {
      height: 1,
      backgroundColor:
        "#E2E8F0",
      marginVertical: 15,
    },

    total: {
      marginTop: 15,
      color: "#2563EB",
      fontSize: 20,
      fontWeight: "800",
    },
  });