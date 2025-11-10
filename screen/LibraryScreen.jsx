import React from "react";
import { View, Text, StyleSheet } from "react-native";

const LibraryScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to your Library </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F9FF",
  },
  text: {
    fontSize: 20,
    fontWeight: "600",
    color: "#010508ff",
  },
});

export default LibraryScreen;
