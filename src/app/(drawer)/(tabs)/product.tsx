import { View, Text, StyleSheet, Image } from "react-native";

export default function ProductScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DESCONTO SEMANAL NO BASEADO</Text>
      <Image
        source={{ uri: "https://i.pinimg.com/1200x/a2/29/40/a22940a7b461fb7064338da17423720d.jpg" }}
        style={styles.image}
      />
      <Text style={styles.desc}>Compre seu baseado bolado por apenas R$11,99 e ganhe um pop it de brinde, APROVEITE!!!! </Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        backgroundColor: "#f0f8ff" 
    },
    title: { 
        fontSize: 24, 
        fontWeight: "bold", 
        marginBottom: 10, 
        color: "#2e8b57" 
    },
    image: { 
        width: 250, 
        height: 250, 
        borderRadius: 15, 
        marginBottom: 15 
    },
    desc: { 
        fontSize: 16, 
        color: "#8b0000", 
        textAlign: "center", 
        paddingHorizontal: 20, 
        marginBottom: 20 
    }
});