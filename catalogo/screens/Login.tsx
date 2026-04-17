import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function Login() {
  return (
    <View style={styles.tela}>

      <View style={styles.header}>
        <Text style={styles.Emoji}>🎮</Text>
        <Text style={styles.Titulo}>Bem-vindo de volta</Text>
        <Text style={styles.SubTitulo}>Faça login para continuar</Text>
      </View>

      <View style={styles.formulario}>

        <View style={styles.field}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="SeuEmail@email.com"
            placeholderTextColor="#aaa"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Sua senha"
            placeholderTextColor="#aaa"
          />
        </View>

        <TouchableOpacity>
          <Text style={styles.esqueceu}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoEntrar} activeOpacity={0.85}>
          <Text style={styles.botaoEntrarText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.divisor}>
          <View style={styles.linha} />
          <Text style={styles.divisorText}>ou</Text>
          <View style={styles.linha} />
        </View>

        <TouchableOpacity style={styles.Google} activeOpacity={0.85}>
          <Text style={styles.GoogleEmoji}>🌐</Text>
          <Text style={styles.GoogleText}>Continuar com Google</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>Não tem uma conta? </Text>
        <TouchableOpacity>
          <Text style={styles.rodapeLink}>Cadastre-se</Text>
        </TouchableOpacity>
      </View>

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
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: "center",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  Emoji: {
    fontSize: 44,
    marginBottom: 12,
  },
  Titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 6,
  },
  SubTitulo: {
    fontSize: 14,
    color: "#aaa",
  },
  formulario: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 20,
    padding: 24,
    borderWidth: 0.5,
    borderColor: "#e8e8e8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    gap: 14,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#666",
  },
  input: {
    height: 46,
    borderWidth: 0.5,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#1a1a1a",
    backgroundColor: "#fafafa",
  },
  esqueceu: {
    fontSize: 13,
    color: "#185fa5",
    fontWeight: "500",
    textAlign: "right",
  },
  botaoEntrar: {
    backgroundColor: "#1a1a1a",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  botaoEntrarText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  divisor: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  linha: {
    flex: 1,
    height: 0.5,
    backgroundColor: "#e0e0e0",
  },
  divisorText: {
    fontSize: 13,
    color: "#aaa",
  },
  Google: {
    height: 48,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#ddd",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#fff",
  },
  GoogleEmoji: {
    fontSize: 18,
  },
  GoogleText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1a1a1a",
  },
  rodape: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
  },
  rodapeTexto: {
    fontSize: 13,
    color: "#888",
  },
  rodapeLink: {
    fontSize: 13,
    color: "#185fa5",
    fontWeight: "600",
  },
});