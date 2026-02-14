import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ToDoForm from "./ToDoForm";
import ToDoList from "./ToDoList";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <ToDoList />
      <ToDoForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});
