import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

import {
  useAddress,
} from "../context/AddressContext";

export default function Profile() {
  const { address } =
    useAddress();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Profile
      </Text>

      <View style={styles.card}>
        <Text style={styles.name}>
          Demo User
        </Text>

        <Text style={styles.email}>
          demo@email.com
        </Text>
      </View>

      <TouchableOpacity
        style={styles.option}
        onPress={() =>
          router.push(
            "/orders" as any
          )
        }
      >
        <Text style={styles.optionText}>
          My Orders
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.option}
        onPress={() =>
          router.push(
            "/address" as any
          )
        }
      >
        <Text style={styles.optionText}>
          Saved Address
        </Text>
      </TouchableOpacity>

      {address && (
        <View
          style={
            styles.addressCard
          }
        >
          <Text
            style={
              styles.addressTitle
            }
          >
            Delivery Address
          </Text>

          <Text>
            {address.name}
          </Text>

          <Text>
            {address.phone}
          </Text>

          <Text>
            {address.address}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.option}
        onPress={() =>
          router.replace(
            "/" as any
          )
        }
      >
        <Text
          style={[
            styles.optionText,
            {
              color: "#EF4444",
            },
          ]}
        >
          Logout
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
      paddingTop: 60,
      paddingHorizontal: 20,
    },

    title: {
      fontSize: 30,
      fontWeight: "800",
      marginBottom: 25,
    },

    card: {
      backgroundColor:
        "#fff",
      padding: 20,
      borderRadius: 20,
      marginBottom: 20,
    },

    name: {
      fontSize: 22,
      fontWeight: "700",
    },

    email: {
      color: "#64748B",
      marginTop: 5,
    },

    option: {
      backgroundColor:
        "#fff",
      padding: 18,
      borderRadius: 15,
      marginBottom: 12,
    },

    optionText: {
      fontWeight: "600",
      fontSize: 16,
    },

    addressCard: {
      backgroundColor:
        "#fff",
      padding: 15,
      borderRadius: 15,
      marginBottom: 20,
    },

    addressTitle: {
      fontWeight: "700",
      marginBottom: 10,
      fontSize: 16,
    },
  });