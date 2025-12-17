import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";

export default function ContactItem({ contact }) {
  const router = useRouter();
  if (!contact) return null;
  const firstLetter = contact.name ? contact.name[0].toUpperCase() : "?";

  return (
    <TouchableOpacity
      onPress={() => router.push(`/details/${contact.id}`)}
      activeOpacity={0.8}
    >
      <View style={styles.card}>
        {contact.image ? (
          <Image source={{ uri: contact.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.letterAvatar]}>
            <Text style={styles.avatarText}>{firstLetter}</Text>
          </View>
        )}

        <View style={styles.info}>
          <Text style={styles.name}>{contact.name}</Text>
          <Text style={styles.phone}>{contact.phone}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const size = 50;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.accent,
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
    fontSize: 20,
    fontWeight: "700",
  },
  info: {
    marginLeft: 16,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  phone: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
