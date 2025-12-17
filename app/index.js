import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import { useLayoutEffect } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import ContactItem from "../components/ContactItem";
import { colors } from "../constants/theme";
import { useContactStore } from "../store/contactStore";

export default function ContactListScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const contacts = useContactStore((state) => state.contacts);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerIcons}>
          <TouchableOpacity
            onPress={() => router.push("/search")}
            style={styles.iconBtn}
          >
            <Ionicons name="search" size={22} color={colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/add")}
            style={styles.iconBtn}
          >
            <Ionicons name="add" size={26} color={colors.primary} />
          </TouchableOpacity>
        </View>
      ),
    });
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ContactItem contact={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headerIcons: {
    flexDirection: "row",
    marginRight: 8,
  },
  iconBtn: {
    marginLeft: 16,
  },
});
