import React, { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Sam Reyes",
    role: "CS Student & Developer",
    bio: "Building cross-platform mobile apps with React Native.",
  });
  const [darkMode, setDarkMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const updateUserProfile = ({ name, role, bio }) => {
    if (!name.trim()) {
      setError("Display name cannot be empty.");
      return;
    }

    setError(null);
    setIsSaving(true);

    setTimeout(() => {
      setUser({
        name: name.trim(),
        role: role.trim() || "Member",
        bio: bio.trim(),
      });
      setIsSaving(false);
    }, 1000);
  };

  const theme = darkMode
    ? {
        screenBg: "#111827",
        cardBg: "#1f2937",
        border: "#374151",
        text: "#f9fafb",
        mutedText: "#9ca3af",
        accent: "#60a5fa",
        inputBg: "#111827",
        inputBorder: "#4b5563",
      }
    : {
        screenBg: "#f3f4f6",
        cardBg: "#ffffff",
        border: "#e5e7eb",
        text: "#111827",
        mutedText: "#6b7280",
        accent: "#2563eb",
        inputBg: "#f9fafb",
        inputBorder: "#d1d5db",
      };

  return (
    <UserContext.Provider
      value={{
        user,
        darkMode,
        isSaving,
        error,
        theme,
        toggleDarkMode,
        updateUserProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
