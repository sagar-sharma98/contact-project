import { useLocalSearchParams, usePathname, useRouter } from "expo-router";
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
import AvatarPicker from "../../components/AvatarPicker";

import { colors } from "../../constants/theme";
import { useContactStore } from "../../store/contactStore";

export default function EditContact() {
  const { id } = useLocalSearchParams();
  const pathname = usePathname();
  const editPath = pathname.includes("/edit");
  const router = useRouter();

  const contact = useContactStore((state) => state.getContactById(id));
  const updateContact = useContactStore((state) => state.updateContact);

  const [name, setName] = useState(contact.name);
  const [phone, setPhone] = useState(contact.phone);
  const [image, setImage] = useState(contact.image);

  const updateHandler = () => {
    console.log("update", name, phone, image);
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Validation Error", "Name and phone fields cannot be empty");
      return;
    }

    if (phone.length !== 10) {
      Alert.alert("Validation Error", "Phone number must be exactly 10 digits");
      return;
    }

    updateContact(id, { name, phone, image });
    router.replace(`/details/${id}`);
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
        <AvatarPicker
          image={image}
          onPick={setImage}
          name={contact.name}
          editPath={editPath}
        />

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

        <TouchableOpacity style={styles.button} onPress={updateHandler}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundCocolors: colors.background,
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
