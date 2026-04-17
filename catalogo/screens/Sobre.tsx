import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💜 Quem sou eu?</Text>

      <View style={styles.card}>
        <Text style={styles.texto}>
          Sou uma menina apaixonada por jogos 🎮.
        </Text>

        <Text style={styles.texto}>
          Criei este app para compartilhar meu amor pelo mundo dos games,
          descobrindo novos títulos e explorando aventuras incríveis.
        </Text>

        <Text style={styles.texto}>
          Aqui você vai encontrar muitos jogos!!!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
    justifyContent: "center",
  },
  titulo: {
    color: "#bb86fc",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1e1e1e",
    padding: 20,
    borderRadius: 12,
  },
  texto: {
    color: "#e0e0e0",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
});