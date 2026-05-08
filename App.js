import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  ActivityIndicator,
  FlatList,
  StyleSheet,
} from "react-native";

export default function App() {
  const [titulo, setTitulo] = useState("");
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(false);

  async function buscarLivro() {
    if (!titulo.trim()) {
      Alert.alert("Título inválido", "Digite o nome de um livro");
      return;
    }

    setLivros([]);
    setLoading(true);

    try {
      const resposta = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          titulo
        )}`
      );

      const dados = await resposta.json();

      if (!dados.docs || dados.docs.length === 0) {
        Alert.alert("Nenhum livro encontrado");
        return;
      }

      setLivros(dados.docs);
    } catch (erro) {
      Alert.alert(
        "Erro",
        "Não foi possível conectar. Verifique sua internet."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Busca de Livros</Text>

      <TextInput
        placeholder="Digite o título do livro"
        placeholderTextColor="#999"
        value={titulo}
        onChangeText={setTitulo}
        style={styles.input}
      />

      <View style={styles.buttonContainer}>
        <Button title="Buscar Livro" onPress={buscarLivro} color="#4F46E5" />
      </View>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#4F46E5"
          style={{ marginTop: 20 }}
        />
      )}

      <FlatList
        data={livros}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.bookTitle}>{item.title}</Text>

            <Text style={styles.info}>
              👨‍💼 Autor:{" "}
              <Text style={styles.value}>
                {item.author_name?.[0] || "Desconhecido"}
              </Text>
            </Text>

            <Text style={styles.info}>
              📅 Ano:{" "}
              <Text style={styles.value}>
                {item.first_publish_year || "N/A"}
              </Text>
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 15,
    color: "#111827",
  },

  buttonContainer: {
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  bookTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4F46E5",
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 5,
  },

  value: {
    fontWeight: "600",
    color: "#111827",
  },
});