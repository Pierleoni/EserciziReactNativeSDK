import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const BASE_URL = "https://randomuser.me/api/?results=100&inc=name";

type RandomUser = {
  name: {
    title: string;
    first: string;
    last: string;
  };
};

const WorkingApi = () => {
  const [users, setUsers] = useState<RandomUser[]>([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        setUsers(data.results);
      } catch (error) {
        console.log(`Errore! ${error}`);
      }
    };
    fetchUser();
  }, []);
  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(_item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name.first}</Text>
            <Text style={styles.name}>{item.name.last}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default WorkingApi;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  name: {
    fontSize: 16,
  },
});
