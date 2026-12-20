import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');

  const addTask = () => {
    // BUG: allows empty tasks (should trim and reject empty input)
    setTasks([...tasks, { id: Date.now().toString(), text: text, done: false }]);
    setText('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // BUG: case-sensitive search (should be case-insensitive)
  const visible = query
    ? tasks.filter((t) => t.text.includes(query))
    : tasks;

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        {/* BUG: pluralization ("1 tasks" instead of "1 task") */}
        <Text style={styles.title}>Tiny Todo</Text>
        <Text style={styles.counter}>{remaining} tasks</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Search tasks"
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.taskBody}
              onPress={() => toggleTask(item.id)}
            >
              <Text
                style={[
                  styles.taskText,
                  item.done && styles.taskDone,
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            {/* BUG: tiny 12pt delete target with no confirmation */}
            <TouchableOpacity
              style={styles.delete}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteText}>x</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}
          </Text>
        }
      />

      <View style={styles.footer}>
        <TextInput
          style={styles.addInput}
          placeholder="Add a task"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 24, fontWeight: 'bold' },
  counter: { fontSize: 14, color: '#666', marginTop: 4 },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  taskBody: { flex: 1 },
  taskText: { fontSize: 16 },
  taskDone: { textDecorationLine: 'line-through', color: '#aaa' },
  delete: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: { fontSize: 12, color: '#c00' },
  empty: { textAlign: 'center', color: '#999', padding: 24 },
  footer: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  addInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  addBtn: {
    backgroundColor: '#007aff',
    borderRadius: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
