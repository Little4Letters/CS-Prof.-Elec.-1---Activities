import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import TaskItem from "./src/components/TaskItem";
import {
  loadTasksFromStorage,
  saveTasksToStorage,
} from "./src/storage/dataService";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // READ: Hydrate state from AsyncStorage when the component mounts
  useEffect(() => {
    const initializeStorage = async () => {
      const savedTasks = await loadTasksFromStorage();
      setTasks(savedTasks);
      setIsLoading(false);
    };

    initializeStorage();
  }, []);

  // Keeps in-memory React state and local device storage synchronized
  const syncTasks = async (updatedTasks) => {
    setTasks(updatedTasks);
    await saveTasksToStorage(updatedTasks);
  };

  // CREATE: Add a new note/task and persist it
  const handleAddTask = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
    };

    const updatedTasks = [newTask, ...tasks];
    setInputText("");
    await syncTasks(updatedTasks);
  };

  // UPDATE (Status): Toggle completion state and persist
  const handleToggleComplete = async (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    await syncTasks(updatedTasks);
  };

  // UPDATE (Content): Modify task text and persist
  const handleUpdateText = async (id, newText) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, text: newText } : task,
    );
    await syncTasks(updatedTasks);
  };

  // DELETE: Remove an item from the list and update storage
  const handleDeleteTask = async (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    await syncTasks(filteredTasks);
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Notes & Tasks</Text>
          <Text style={styles.subtitle}>
            {tasks.length === 0
              ? "Stored locally on device"
              : `${completedCount} of ${tasks.length} completed`}
          </Text>
        </View>

        {/* Create Input Bar */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Write a note or task..."
            placeholderTextColor="#9AA0A6"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
          />
          <TouchableOpacity
            style={[
              styles.addButton,
              !inputText.trim() && styles.addButtonDisabled,
            ]}
            onPress={handleAddTask}
            disabled={!inputText.trim()}
          >
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Task List */}
        {isLoading ? (
          <View style={styles.centerState}>
            <ActivityIndicator size="large" color="#1A73E8" />
          </View>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyTitle}>No saved items yet</Text>
                <Text style={styles.emptySubtitle}>
                  Add a note above. Your list will automatically save to your
                  device.
                </Text>
              </View>
            }
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggleComplete={handleToggleComplete}
                onUpdateText={handleUpdateText}
                onDelete={handleDeleteTask}
              />
            )}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#202124",
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    color: "#5F6368",
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 6,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#DADCE0",
    shadowColor: "#202124",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#202124",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addButton: {
    backgroundColor: "#1A73E8",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  addButtonDisabled: {
    backgroundColor: "#AECBFA",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 24,
  },
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyBox: {
    marginTop: 48,
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3C4043",
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#80868B",
    textAlign: "center",
    lineHeight: 20,
  },
});
