import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from "react-native";

export default function Cadastro() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>

        <View style={styles.header}>
          <View style={styles.fundocircular}>
            <Text style={styles.icone}>👤</Text>
          </View>
          <Text style={styles.title}>Criar conta</Text>
          <Text style={styles.subtitle}>Preencha os dados para se cadastrar</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Nome</Text>
            <TextInput style={styles.input} placeholder="Nicole" placeholderTextColor="#aaa" />
          </View>
          <View style={[styles.field, { flex: 1 }]}>
            <Text style={styles.label}>Sobrenome</Text>
            <TextInput style={styles.input} placeholder="Suzuki" placeholderTextColor="#aaa" />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="joao@email.com"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            placeholder="(17) 99999-0000"
            placeholderTextColor="#aaa"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Mínimo 8 caracteres"
            placeholderTextColor="#aaa"
            secureTextEntry
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Confirmar senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Repita a senha"
            placeholderTextColor="#aaa"
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.85}>
          <Text style={styles.btnText}>Cadastrar</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem uma conta? </Text>
          <TouchableOpacity>
            <Text style={styles.footerLink}>Entrar</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5f5f0",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 28,
    width: "100%",
    maxWidth: 400,
    borderWidth: 0.5,
    borderColor: "#e0e0e0",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  fundocircular: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#e6f1fb",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  icone: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
  },
  divider: {
    height: 0.5,
    backgroundColor: "#e0e0e0",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#666",
    marginBottom: 6,
  },
  input: {
    height: 42,
    borderWidth: 0.5,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#1a1a1a",
    backgroundColor: "#fff",
  },
  btnPrimary: {
    backgroundColor: "#1a1a1a",
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
  footerText: {
    fontSize: 13,
    color: "#888",
  },
  footerLink: {
    fontSize: 13,
    color: "#185fa5",
    fontWeight: "500",
  },
});