import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const [Name, setName] = useState("");
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Check if Anjali Loves You!</Text>
      <Text style={styles.text}>Enter Your Name:</Text>
      <TextInput
        style={styles.nameField}
        value={Name}
        onChangeText={setName}
        onSubmitEditing={() => router.navigate("/result")}
      />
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
    fontWeight: "900",
  },
  text: {
    fontSize: 24,
  },
  nameField: {
    width: 100,
    textAlign: "center",
    borderColor: "#F0A",
    borderRadius: 16,
    borderWidth: 2,
    shadowOpacity: 0.4,
    shadowColor: "#F0A",
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: -12,
    },
  },
});
