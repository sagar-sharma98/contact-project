import { useState } from "react";
import { FlatList, StyleSheet, TextInput, View } from "react-native";
import ContactItem from "../components/ContactItem";
import { colors } from "../constants/theme";
import { useContactStore } from "../store/contactStore";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const allContacts = useContactStore((state) => state.contacts);
  const searchContacts = useContactStore((state) => state.searchContacts);

  const results = query.trim() ? searchContacts(query) : allContacts;

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search by name or number"
        placeholderTextColor={colors.textSecondary}
        value={query}
        onChangeText={setQuery}
        style={styles.searchInput}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ContactItem contact={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 12,
  },
  searchInput: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.accent,
    color: colors.textPrimary,
  },
});
