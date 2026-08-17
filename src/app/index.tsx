import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

const API_KEY = "129b0e97";

export default function HomeScreen() {
  const [busca, setBusca] = useState("");
  const [filme, setFilme] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function buscarFilme() {
    if (!busca.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?t=${encodeURIComponent(busca)}&apikey=${API_KEY}`,
      );

      const data = await response.json();

      if (data.Response === "True") {
        setFilme(data);
      } else {
        setFilme(null);
        alert("Filme nãõ encontrado");
      }
    } catch (error) {
      alert("Erro ao consultar a API");
    }

    setLoading(false);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Busca de Filme</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome de um filme"
        value={busca}
        onChangeText={setBusca}
      />

      <Button title={"Buscar Filme"} onPress={buscarFilme} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {filme && (
        <View style={styles.card}>
          <Image source={{ uri: filme.Poster }} style={styles.poster} />

          <Text style={styles.movieTitle}>{filme.Title}</Text>

          <Text>Ano: {filme.Year}</Text>
          <Text>Genero: {filme.Genre}</Text>
          <Text>Diretor: {filme.Director}</Text>
          <Text>IMDb: {filme.imdbRating}</Text>

          <Text style={styles.plot}>{filme.Plot}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  card: {
    marginTop: 20,
    alignItems: "center",
  },
  poster: {
    width: 220,
    height: 330,
    borderRadius: 10,
  },
  movieTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
    textAlign: "center",
  },
  plot: {
    marginTop: 10,
    textAlign: "justify",
  },
});
