import React from "react";
import { View, Text, FlatList, Image, StyleSheet, Button } from "react-native";


export default function OrderScreen() {
  // Lista de pedidos com imagens
  const pedidos = [
    { nome: 'violão', imagem: 'https://i.pinimg.com/736x/5a/fd/0f/5afd0f88b21356d839fdb56260b78d57.jpg' },
    { nome: 'Enzo Fernandes da Silva', imagem: 'https://i.pinimg.com/736x/ca/d5/2d/cad52d7119b37b270ccea21c89476626.jpg' },
    { nome: 'Curso Sabedoria', imagem: 'https://i.pinimg.com/736x/e7/10/08/e71008d953943323a91cccc730bf0232.jpg' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Lista de Pedidos</Text>

      
      
      <FlatList
        data={pedidos}
        renderItem={({ item }) => (
          <View style={{ alignItems: "center", marginVertical: 10 }}>
            <Image 
              source={{ uri: item.imagem }} 
              style={{ width: 100, height: 100, marginBottom: 5 }} 
            />
            <Text style={styles.text}>{item.nome}</Text>
          </View>
        )}
      />

    <View style={styles.buttonContainer}>
        <Button 
          title="Finalizar Pedido" 
          onPress={() => alert("Pedido finalizado!")}
          color="#008000" 
        />
      </View>
    </View>
    
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        backgroundColor: "#e0f7fa" 
    },
    text: { 
        fontSize: 22, 
        fontWeight: "bold", 
        color: "#006064"
    },
    buttonContainer: { 
        marginVertical: 20, 
    }
});
