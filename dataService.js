import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@notes_todo_items_v1";

/**
 * READ: Retrieves and parses the saved task array from device storage.
 */
export const loadTasksFromStorage = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue !== null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error("Error reading data from AsyncStorage:", error);
    return [];
  }
};

/**
 * WRITE: Serializes the task array to a JSON string and saves it to device storage.
 */
export const saveTasksToStorage = async (tasks) => {
  try {
    const jsonValue = JSON.stringify(tasks);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error saving data to AsyncStorage:", error);
  }
};
