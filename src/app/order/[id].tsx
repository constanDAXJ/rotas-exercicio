import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function OrderDetails() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Detalhes do Pedido</Text>
      <Text style={styles.param}>Pedido ID: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        backgroundColor: "#dff6ff" 
    },
    text: { 
        fontSize: 22, 
        fontWeight: "bold", 
        marginBottom: 10, 
        color: "#0a3d62" 
    },
    param: { 
        fontSize: 18, 
        color: "#3c6382" 
    }
});