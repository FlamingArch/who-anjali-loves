import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [Name, setName] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Check if Anjali Loves You!</Text>
      <Text style={styles.text}>FUCK YOU, {Name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    margin: 20,
    borderRadius: 40,
    gap: 40,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#FDE",
  },
  header: {
    fontSize: 40,
    color: "#F0A",
    fontWeight: "900"
  },
  text: {
    fontSize: 24,
    fontWeight: 900,
  },
});
