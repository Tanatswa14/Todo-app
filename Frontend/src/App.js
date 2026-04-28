import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const API_URL = "https://todo-app-2-xxxx.onrender.com/todos"

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text.trim()) return;
    await axios.post(API, { text });
    setText("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  const toggleComplete = async (todo) => {
    await axios.put(`${API}/${todo._id}`, {
      ...todo,
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditingText(todo.text);
  };

  const saveEdit = async (id) => {
    await axios.put(`${API}/${id}`, { text: editingText });
    setEditingId(null);
    setEditingText("");
    fetchTodos();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-6">
        
        <h1 className="text-3xl font-bold mb-6 text-center">
          Todo App
        </h1>

        {/* Input */}
        <div className="flex gap-3 mb-6">
          <input
            className="flex-1 border rounded-lg p-2"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a task..."
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Add
          </button>
        </div>

        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Task</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {todos.map((todo) => (
              <tr key={todo._id} className="border-b">

                {/* Task */}
                <td className="p-3">
                  {editingId === todo._id ? (
                    <input
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="border p-1 rounded"
                    />
                  ) : (
                    <span className={todo.completed ? "line-through text-gray-400" : ""}>
                      {todo.text}
                    </span>
                  )}
                </td>

                {/* Status */}
                <td className="p-3">
                  <span className={todo.completed ? "text-green-600" : "text-yellow-600"}>
                    {todo.completed ? "Completed" : "Pending"}
                  </span>
                </td>

                {/* Actions */}
                <td className="p-3 flex gap-2 justify-center">
                  
                  <button
                    onClick={() => toggleComplete(todo)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    ✓
                  </button>

                  {editingId === todo._id ? (
                    <button
                      onClick={() => saveEdit(todo._id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(todo)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    X
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default App;
