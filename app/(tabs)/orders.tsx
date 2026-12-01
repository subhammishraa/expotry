import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

import { useOrders } from "../context/OrderContext";

export default function Orders() {
  const { orders } = useOrders();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        My Orders
      </Text>

      {orders.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            No Orders Yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) =>
            item.id
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.orderId}>
                Order #{item.id}
              </Text>

              <Text style={styles.info}>
                Customer:{" "}
                {item.customerName}
              </Text>

              <Text style={styles.info}>
                Phone:{" "}
                {item.customerPhone}
              </Text>

              <Text style={styles.info}>
                Address:{" "}
                {item.customerAddress}
              </Text>

              <Text style={styles.info}>
                Date: {item.date}
              </Text>

              <Text style={styles.total}>
                Total ₹{item.total}
              </Text>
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
    backgroundColor: "#0F172A",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: "#94A3B8",
    fontSize: 18,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 15,
  },

  orderId: {
    fontWeight: "800",
    fontSize: 18,
    marginBottom: 10,
  },

  info: {
    color: "#475569",
    marginBottom: 5,
  },

  total: {
    marginTop: 10,
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 18,
  },
});