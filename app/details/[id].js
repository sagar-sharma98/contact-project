import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../../constants/theme";
import { useContactStore } from "../../store/contactStore";

export default function ContactDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  console.log("route", router.name);

  const contact = useContactStore((state) => state.getContactById(id));
  const deleteContact = useContactStore((state) => state.deleteContact);

  if (!contact) {
    return null;
  }
  const firstLetter = contact.name ? contact.name[0].toUpperCase() : "?";

  const deleteHandler = () => {
    deleteContact(id);
    router.replace("/");
  };



  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        {contact.image ? (
          <Image source={{ uri: contact.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.letterAvatar]}>
            <Text style={styles.avatarText}>{firstLetter}</Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Ionicons
            name="person"
            size={20}
            color={colors.primary}
            style={styles.icon}
          />
          <Text style={styles.value}>{contact.name}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Ionicons
            name="call"
            size={20}
            color={colors.primary}
            style={styles.icon}
          />
          <Text style={styles.value}>{contact.phone}</Text>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.edit]}
          onPress={() => router.replace(`/edit/${id}`)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.delete]}
          onPress={deleteHandler}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const size = 90;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    paddingVertical: 30,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.accent,
    paddingVertical: 24,
    paddingHorizontal: 20,

    marginBottom: 32,
  },
  avatar: {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  letterAvatar: {
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: colors.white,
    fontSize: 40,
    fontWeight: "400",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  icon: {
    marginRight: 12,
  },
  value: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.accent,
    marginVertical: 12,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  edit: {
    backgroundColor: colors.primary,
  },
  delete: {
    backgroundColor: colors.delete,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
