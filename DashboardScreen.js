import React, { useContext } from "react";
import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { UserContext } from "../context/UserContext";

export default function DashboardScreen() {
  const { user, darkMode, theme, toggleDarkMode } = useContext(UserContext);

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
        <Text style={[styles.badge, { color: theme.accent }]}>
          ACTIVE PROFILE
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>{user.name}</Text>
        <Text style={[styles.subtitle, { color: theme.mutedText }]}>
          {user.role}
        </Text>
        <Text style={[styles.body, { color: theme.text }]}>{user.bio}</Text>
      </View>

      <View
        style={[
          styles.card,
          styles.row,
          { backgroundColor: theme.cardBg, borderColor: theme.border },
        ]}
      >
        <View>
          <Text style={[styles.label, { color: theme.text }]}>
            Appearance Mode
          </Text>
          <Text style={[styles.caption, { color: theme.mutedText }]}>
            Currently using {darkMode ? "Dark" : "Light"} theme
          </Text>
        </View>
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
  badge: { fontSize: 11, fontWeight: "700", letterSpacing: 1, marginBottom: 6 },
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { fontSize: 15, marginTop: 2, marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 22 },
  label: { fontSize: 16, fontWeight: "600" },
  caption: { fontSize: 13, marginTop: 2 },
});
