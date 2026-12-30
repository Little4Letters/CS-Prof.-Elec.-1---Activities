// This component represents a single task item in the task list.
// It allows users to toggle completion, edit the task text, and delete the task.
// The component uses React Native's built-in components and styles to create a visually appealing and interactive UI.

import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function TaskItem({
  task,
  onToggleComplete,
  onUpdateText,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(task.text);

  const handleSaveEdit = () => {
    const trimmed = draftText.trim();
    if (!trimmed) return;
    onUpdateText(task.id, trimmed);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setDraftText(task.text);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <View style={[styles.card, styles.editingCard]}>
        <TextInput
          style={styles.editInput}
          value={draftText}
          onChangeText={setDraftText}
          autoFocus
          multiline
          placeholder="Update your note..."
          placeholderTextColor="#9AA0A6"
        />
        <View style={styles.editActions}>
          <TouchableOpacity
            style={[styles.actionChip, styles.cancelChip]}
            onPress={handleCancelEdit}
          >
            <Text style={styles.cancelChipText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionChip, styles.saveChip]}
            onPress={handleSaveEdit}
          >
            <Text style={styles.saveChipText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, task.completed && styles.completedCard]}>
      <TouchableOpacity
        style={styles.contentArea}
        onPress={() => onToggleComplete(task.id)}
        activeOpacity={0.7}
      >
        <View
          style={[styles.checkbox, task.completed && styles.checkboxChecked]}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text
          style={[styles.taskText, task.completed && styles.taskTextCompleted]}
        >
          {task.text}
        </Text>
      </TouchableOpacity>

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.actionChip, styles.editChip]}
          onPress={() => {
            setDraftText(task.text);
            setIsEditing(true);
          }}
        >
          <Text style={styles.editChipText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionChip, styles.deleteChip]}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.deleteChipText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E8EAED",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#202124",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  completedCard: {
    backgroundColor: "#F8F9FA",
    borderColor: "#F1F3F4",
  },
  editingCard: {
    flexDirection: "column",
    alignItems: "stretch",
    backgroundColor: "#FEF7E0",
    borderColor: "#FDE293",
  },
  contentArea: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#8AB4F8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#FFFFFF",
  },
  checkboxChecked: {
    backgroundColor: "#81C995",
    borderColor: "#81C995",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  taskText: {
    flex: 1,
    fontSize: 15,
    color: "#202124",
    lineHeight: 21,
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: "#80868B",
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 6,
  },
  actionChip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  editChip: {
    backgroundColor: "#E8F0FE",
  },
  editChipText: {
    color: "#1A73E8",
    fontSize: 12,
    fontWeight: "600",
  },
  deleteChip: {
    backgroundColor: "#FCE8E6",
  },
  deleteChipText: {
    color: "#D93025",
    fontSize: 12,
    fontWeight: "600",
  },
  editInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DADCE0",
    padding: 10,
    fontSize: 15,
    color: "#202124",
    minHeight: 48,
    marginBottom: 10,
  },
  editActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  cancelChip: {
    backgroundColor: "#F1F3F4",
  },
  cancelChipText: {
    color: "#5F6368",
    fontSize: 13,
    fontWeight: "600",
  },
  saveChip: {
    backgroundColor: "#1A73E8",
  },
  saveChipText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});
