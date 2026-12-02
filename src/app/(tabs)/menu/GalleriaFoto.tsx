import { Foto } from "@/types/galleriaFoto";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const GalleriaFoto = () => {
  const [foto, setFoto] = useState<Foto[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/photos?_limit=10",
        );
        const data = await response.json();
        setFoto(data);
        setIsLoading(false);
      } catch (error) {
        // Se l'errore è istanza di Error
        if (error instanceof Error) {
          // Aggiorno lo stato dell'errore estrapolando il messaggio dell'errore
          setErrore(error.message);
        }
        // e aggiorno lo stato di isLoading a false
        setIsLoading(false);
      }
    };
    // Invoco la funzione asincrona
    fetchData();
  }, []);
  return (
    <View style={styles.container}>
      {/* Se isLoading è true mostra il messaggio di caricamento */}
      {isLoading && <Text>Caricamento...</Text>}
      {/* Se errore è valorizzato mostra il messaggio di errore */}
      {errore && <Text>{errore}</Text>}
      {/* Se isLoading è false e errore è null allora viene mostrata la lista delle foto */}
      {!isLoading && !errore && (
        <FlatList
          // Itero sull array foto(stato)
          data={foto}
          //  estraggo l'id per ciascun item e lo converto in una stringa 
          keyExtractor={(item) => item.id.toString()}
          //  Tramite la desrutturazione prendo ciascun item e accedo a ciascun campo e li renderizzo 
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.id}>#{item.id}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.url}>{item.url}</Text>
              <Text style={styles.url}>{item.thumbnailUrl}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default GalleriaFoto;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    padding: 16,
    gap: 6,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 12,
  },
  id: {
    fontSize: 12,
    color: "#999999",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1b1919ff",
  },
  url: {
    fontSize: 12,
    color: "#1a73e8",
  },
});
