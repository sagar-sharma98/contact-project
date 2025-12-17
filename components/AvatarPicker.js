import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";

export default function AvatarPicker({
  name,
  image,
  onPick,
  editPath = false,
}) {
  const firstLetter = name ? name[0].toUpperCase() : "?";

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.7,
    });
    console.log("add", result);

    if (!result.canceled) {
      onPick(result.assets[0].uri);
    }
  };

  return (
    <TouchableOpacity onPress={pickImage} style={styles.container}>
      <View style={styles.avatarWrapper}>
        {editPath ? (
          image ? (
            <Image source={{ uri: image }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.letterAvatar]}>
              <Text style={styles.avatarText}>{firstLetter}</Text>
            </View>
          )
        ) : image ? (
          <Image source={{ uri: image }} style={styles.avatar} />
        ) : (
          <Ionicons name="person" size={48} color={colors.primary} />
        )}

        <View style={styles.camera}>
          <Ionicons name="camera" color={colors.white} size={16} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const size = 120;

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    marginVertical: 24,
  },
  avatarWrapper: {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: size,
    height: size,
    borderRadius: size / 2,
  },
  camera: {
    position: "absolute",
    bottom: 6,
    right: 6,
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 6,
  },

  letterAvatar: {
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: colors.white,
    fontSize: 60,
    fontWeight: "400",
  },
});
