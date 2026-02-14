import { Button, StyleSheet, TextInput, View } from "react-native";

export default function ToDoForm() {
  return (
    <View style={styles.form}>
      <TextInput style={styles.input} placeholder="Enter new task" />
      <Button title="Add Task" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
});
