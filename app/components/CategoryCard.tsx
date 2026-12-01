import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  title: string;
};

export default function CategoryCard({
  title,
}: Props) {
  return (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    marginRight: 10,
    elevation: 3,
  },

  text: {
    fontWeight: "600",
    color: "#0F172A",
  },
});