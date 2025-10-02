import { View, Text, StyleSheet, Button } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Olha a loja ai👍</Text>
      <Button title="Dar aquela olhada gostosa" onPress={() => router.push("/(drawer)/(tabs)/order")} />
    </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        backgroundColor: "#cce7ff" 
    },
    text: { 
        fontSize: 20, 
        fontWeight: "bold", 
        marginBottom: 20, 
        color: "#00509e" 
    }
});