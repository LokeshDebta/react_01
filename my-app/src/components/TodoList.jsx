function TodoList() {
  const todos = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build Projects" },
    { id: 3, task: "Crack Interviews" },
  ];

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.task}</li>
      ))}
    </ul>
  );
}

export default TodoList;