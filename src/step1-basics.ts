// Step 1: Just a normal program (like main() in C++)

// In C++: struct Task { int id; string title; bool done; };
interface Task {
  id: number;
  title: string;
  done: boolean;
}

// In C++: vector<Task> tasks = { ... };
const tasks: Task[] = [
  { id: 1, title: "DSA: Binary Trees", done: false },
  { id: 2, title: "ECE: Timers", done: false },
];

// Add one more task (like tasks.push_back(...) in C++)
tasks.push({ id: 3, title: "Learn TypeScript", done: true });

// Print every task (like cout in C++)
for (const task of tasks) {
  console.log(task.id, "-", task.title, "| Done:", task.done);
}
