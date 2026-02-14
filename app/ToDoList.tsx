import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ToDoList() {
  return (
    <ScrollView>
      <Pressable>
        <View style={[styles.task, styles.completed]}>
          <Text style={styles.taskText}>Do Laundry</Text>
        </View>
      </Pressable>

      <Pressable>
        <View style={styles.task}>
          <Text style={styles.taskText}>Go to Gym</Text>
        </View>
      </Pressable>

      <Pressable>
        <View style={[styles.task, styles.completed]}>
          <Text style={styles.taskText}>Walk Dog</Text>
        </View>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  task: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    marginBottom: 10,
    borderRadius: 8,
  },
  completed: {
    backgroundColor: "#d4edda",
  },
  taskText: {
    fontSize: 18,
  },
});
