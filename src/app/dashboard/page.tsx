"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, Check, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import LoadingOverlay from "../components/LoadingOverlay";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  user_id: string;
  created_at?: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  // 🧩 Fetch todos when page loads
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("❌ Error fetching todos:", error.message);
    } else {
      setTodos(data || []);
    }

    setLoading(false);
  };

  // ➕ Add a new todo
  const addTodo = async () => {
    if (!newTask.trim()) return;
    setAdding(true);

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) return;

    const { data, error } = await supabase
      .from("todos")
      .insert([{ title: newTask, completed: false, user_id: session.user.id }])
      .select()
      .single();

    if (error) {
      console.error("❌ Error adding todo:", error.message);
    } else if (data) {
      setTodos((prev) => [data, ...prev]);
      setNewTask("");
    }

    setAdding(false);
  };

  // ✏️ Start editing
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditValue(todo.title);
  };

  // 💾 Save edited todo
  const saveEdit = async (id: string) => {
    const { error } = await supabase
      .from("todos")
      .update({ title: editValue })
      .eq("id", id);

    if (error) {
      console.error("❌ Error saving edit:", error.message);
    } else {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, title: editValue } : t))
      );
      setEditingId(null);
      setEditValue("");
    }
  };

  // ✅ Toggle complete
  const toggleTodo = async (id: string, completed: boolean) => {
    const { error } = await supabase
      .from("todos")
      .update({ completed: !completed })
      .eq("id", id);

    if (error) {
      console.error("❌ Error toggling todo:", error.message);
    } else {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    }
  };

  // 🗑️ Delete a todo
  const deleteTodo = async (id: string) => {
    const { error } = await supabase.from("todos").delete().eq("id", id);
    if (error) {
      console.error("❌ Error deleting todo:", error.message);
    } else {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    }
  };

  // 🚪 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) return <LoadingOverlay text="Loading your tasks..." />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white flex flex-col">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 px-6 py-4 bg-white/10 backdrop-blur-md border-b border-white/10 shadow-lg">
        <h1 className="text-2xl font-bold tracking-wide">My Tasks</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      {/* Add Task */}
      <main className="flex flex-col items-center px-4 py-8 flex-grow">
        <div className="w-full max-w-md flex gap-2 mb-8">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter new task..."
            className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <button
            onClick={addTodo}
            disabled={adding}
            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition"
          >
            {adding ? "Adding..." : <Plus size={20} />}
          </button>
        </div>

        {/* Task List */}
        <ul className="w-full max-w-md space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-white/10 px-4 py-3 rounded-lg border border-white/10 hover:bg-white/20 transition"
            >
              <div
                className={`flex items-center gap-3 ${
                  todo.completed ? "line-through text-gray-400" : ""
                }`}
              >
                <button onClick={() => toggleTodo(todo.id, todo.completed)}>
                  <Check
                    size={20}
                    className={`${
                      todo.completed
                        ? "text-green-400"
                        : "text-gray-400 hover:text-green-400"
                    }`}
                  />
                </button>
                {editingId === todo.id ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="bg-gray-700 border border-gray-500 px-2 py-1 rounded"
                  />
                ) : (
                  <span>{todo.title}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {editingId === todo.id ? (
                  <button
                    onClick={() => saveEdit(todo.id)}
                    className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    <Edit2 size={18} />
                  </button>
                )}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="text-gray-400 mt-8">No tasks yet. Add one above 👆</p>
        )}
      </main>
    </div>
  );
}
