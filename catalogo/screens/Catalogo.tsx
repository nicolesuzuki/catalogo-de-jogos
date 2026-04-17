import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";

const jogos = [
  { id: "1", titulo: "Elden Ring", genero: "RPG", nota: 9.8, preco: "R$ 249,90", emoji: "⚔️", cor: "#e6f1fb" },
  { id: "2", titulo: "God of War", genero: "Ação", nota: 9.7, preco: "R$ 299,90", emoji: "🪓", cor: "#faece7" },
  { id: "3", titulo: "The Last of Us", genero: "Aventura", nota: 9.5, preco: "R$ 199,90", emoji: "🌿", cor: "#eaf3de" },
  { id: "4", titulo: "Hollow Knight", genero: "Plataforma", nota: 9.2, preco: "R$ 39,90", emoji: "🦋", cor: "#eeedfe" },
  { id: "5", titulo: "Celeste", genero: "Plataforma", nota: 9.0, preco: "R$ 29,90", emoji: "🏔️", cor: "#fbeaf0" },
  { id: "6", titulo: "Red Dead 2", genero: "Mundo Aberto", nota: 9.6, preco: "R$ 149,90", emoji: "🤠", cor: "#faeeda" },
];

export default function Catalogo() {
  return (
    <View style={styles.tela}>

      <View style={styles.header}>
        <Text style={styles.headerSub}>🎮 Bem-vindo</Text>
        <Text style={styles.headerTitulo}>Catálogo de Jogos</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.lista}>
        {jogos.map((jogo) => (
          <TouchableOpacity key={jogo.id} style={styles.card} activeOpacity={0.85}>

            <View style={[styles.iconeBox, { backgroundColor: jogo.cor }]}>
              <Text style={styles.icone}>{jogo.emoji}</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.titulo}>{jogo.titulo}</Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{jogo.genero}</Text>
                </View>
                <Text style={styles.nota}>⭐ {jogo.nota}</Text>
              </View>
            </View>

            <View style={styles.precoBox}>
              <Text style={styles.preco}>{jogo.preco}</Text>
              <Text style={styles.seta}>›</Text>
            </View>

          </TouchableOpacity>
        ))}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#f7f6f2",
  },
  header: {
    backgroundColor: "#1a1a1a",
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerSub: {
    fontSize: 13,
    color: "#aaa",
    marginBottom: 4,
  },
  headerTitulo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
  },
  lista: {
    padding: 20,
    gap: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 0.5,
    borderColor: "#e8e8e8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  iconeBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  icone: {
    fontSize: 26,
  },
  info: {
    flex: 1,
    gap: 6,
  },
  titulo: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  tag: {
    backgroundColor: "#f1efe8",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#666",
  },
  nota: {
    fontSize: 12,
    color: "#ef9f27",
    fontWeight: "600",
  },
  precoBox: {
    alignItems: "flex-end",
    gap: 4,
  },
  preco: {
    fontSize: 13,
    fontWeight: "700",
    color: "#185fa5",
  },
  seta: {
    fontSize: 20,
    color: "#ccc",
    fontWeight: "300",
  },
});