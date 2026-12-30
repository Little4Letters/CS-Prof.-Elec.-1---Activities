import React, { useContext, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { UserContext } from "../context/UserContext";

export default function SettingsScreen() {
  const {
    user,
    darkMode,
    isSaving,
    error,
    theme,
    updateUserProfile,
    toggleDarkMode,
  } = useContext(UserContext);

  const [nameInput, setNameInput] = useState(user.name);
  const [roleInput, setRoleInput] = useState(user.role);
  const [bioInput, setBioInput] = useState(user.bio);

  const handleSave = () => {
    updateUserProfile({
      name: nameInput,
      role: roleInput,
      bio: bioInput,
    });
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.screen,
        { backgroundColor: theme.screenBg },
      ]}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: theme.cardBg, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.sectionHeading, { color: theme.text }]}>
          Edit Profile
        </Text>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Text style={[styles.inputLabel, { color: theme.mutedText }]}>
          Display Name
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBg,
              borderColor: theme.inputBorder,
              color: theme.text,
            },
          ]}
          value={nameInput}
          onChangeText={setNameInput}
          placeholder="Enter your name"
          placeholderTextColor="#888888"
        />

        <Text style={[styles.inputLabel, { color: theme.mutedText }]}>
          Role / Title
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBg,
              borderColor: theme.inputBorder,
              color: theme.text,
            },
          ]}
          value={roleInput}
          onChangeText={setRoleInput}
          placeholder="Enter your role"
          placeholderTextColor="#888888"
        />

        <Text style={[styles.inputLabel, { color: theme.mutedText }]}>Bio</Text>
        <TextInput
          style={[
            styles.input,
            styles.textArea,
            {
              backgroundColor: theme.inputBg,
              borderColor: theme.inputBorder,
              color: theme.text,
            },
          ]}
          value={bioInput}
          onChangeText={setBioInput}
          placeholder="Write a short bio"
          placeholderTextColor="#888888"
          multiline
        />

        {isSaving ? (
          <View style={styles.savingContainer}>
            <ActivityIndicator size="small" color="#2563eb" />
            <Text style={styles.savingText}>Saving...</Text>
          </View>
        ) : (
          <Pressable style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </Pressable>
        )}
      </View>

      <View
        style={[
          styles.card,
          styles.row,
          { backgroundColor: theme.cardBg, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.text }]}>Dark Theme</Text>
        <Switch value={darkMode} onValueChange={toggleDarkMode} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, padding: 18, gap: 16 },
  card: { borderRadius: 12, padding: 18, borderWidth: 1 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionHeading: { fontSize: 18, fontWeight: "700", marginBottom: 14 },
  label: { fontSize: 16, fontWeight: "600" },
  inputLabel: { fontSize: 13, fontWeight: "600", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 14,
  },
  textArea: { minHeight: 72, textAlignVertical: "top" },
  saveButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  saveButtonText: { color: "#ffffff", fontSize: 15, fontWeight: "600" },
  savingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 13,
    gap: 10,
  },
  savingText: { fontSize: 15, fontWeight: "600", color: "#2563eb" },
  errorBox: {
    backgroundColor: "#fee2e2",
    borderColor: "#ef4444",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 14,
  },
  errorText: { color: "#b91c1c", fontSize: 14, fontWeight: "500" },
});
