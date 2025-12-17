import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AvatarPicker from "../components/AvatarPicker";
import { colors } from "../constants/theme";
import { useContactStore } from "../store/contactStore";

export default function AddContact() {
  const router = useRouter();
  const addContact = useContactStore((state) => state.addContact);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState(null);

  const saveHandler = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Name and phone fields cannot be empty");
      return;
    }
    if (phone.length !== 10) {
      Alert.alert("Phone number must be exactly 10 digits");
      return;
    }
    addContact({ id: Date.now().toString(), name, phone, image });
    router.back();
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.scrollContainer}
      extraHeight={150}
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <AvatarPicker image={image} onPick={setImage} />

        <Text style={styles.label}>Name</Text>
        <TextInput
          placeholder="Enter name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          placeholder="Enter phone number"
          keyboardType="number-pad"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
        />

        <TouchableOpacity style={styles.button} onPress={saveHandler}>
          <Text style={styles.buttonText}>Save </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  label: {
    marginBottom: 6,
    paddingLeft: 4,
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  input: {
    height: 52,
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
