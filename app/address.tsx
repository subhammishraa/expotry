import React, {
  useState,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { router } from "expo-router";

import {
  useAddress,
} from "./context/AddressContext";

export default function AddressScreen() {
  const {
    address,
    saveAddress,
  } = useAddress();

  const [name, setName] =
    useState(
      address?.name || ""
    );

  const [phone, setPhone] =
    useState(
      address?.phone || ""
    );

  const [fullAddress,
    setFullAddress,
  ] = useState(
    address?.address || ""
  );

  const handleSave = () => {
    if (
      !name ||
      !phone ||
      !fullAddress
    ) {
      Alert.alert(
        "Error",
        "Please fill all fields"
      );

      return;
    }

    saveAddress({
      name,
      phone,
      address:
        fullAddress,
    });

    Alert.alert(
      "Success",
      "Address Saved"
    );

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Delivery Address
      </Text>

      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={name}
        onChangeText={
          setName
        }
      />

      <TextInput
        placeholder="Phone Number"
        keyboardType="phone-pad"
        style={styles.input}
        value={phone}
        onChangeText={
          setPhone
        }
      />

      <TextInput
        placeholder="Full Address"
        multiline
        style={[
          styles.input,
          styles.addressInput,
        ]}
        value={fullAddress}
        onChangeText={
          setFullAddress
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={
          handleSave
        }
      >
        <Text
          style={
            styles.buttonText
          }
        >
          Save Address
        </Text>
      </TouchableOpacity>

      {address && (
        <View
          style={
            styles.savedCard
          }
        >
          <Text
            style={
              styles.savedTitle
            }
          >
            Current Address
          </Text>

          <Text>
            {address.name}
          </Text>

          <Text>
            {address.phone}
          </Text>

          <Text>
            {
              address.address
            }
          </Text>
        </View>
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
      padding: 20,
      paddingTop: 60,
    },

    title: {
      fontSize: 30,
      fontWeight: "800",
      marginBottom: 25,
      color: "#0F172A",
    },

    input: {
      backgroundColor:
        "#fff",
      borderRadius: 15,
      paddingHorizontal: 15,
      height: 55,
      marginBottom: 15,
    },

    addressInput: {
      height: 120,
      textAlignVertical:
        "top",
      paddingTop: 15,
    },

    button: {
      backgroundColor:
        "#2563EB",
      height: 55,
      borderRadius: 15,
      justifyContent:
        "center",
      alignItems: "center",
    },

    buttonText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 16,
    },

    savedCard: {
      marginTop: 30,
      backgroundColor:
        "#fff",
      borderRadius: 15,
      padding: 15,
    },

    savedTitle: {
      fontWeight: "700",
      fontSize: 18,
      marginBottom: 10,
    },
  });