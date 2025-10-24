// src/hooks/useTasks.ts
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  user_id: string;
  created_at: string;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Fetch all tasks
  const fetchTasks = async () => {
    setLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    const { data, error: err } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (err) setError(err.message);
    else setTasks(data || []);

    setLoading(false);
  };

  // ➕ Add Task
  const addTask = async (title: string) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error: err } = await supabase
      .from("tasks")
      .insert([{ title, user_id: user.id, completed: false }]);
    if (err) setError(err.message);

    await fetchTasks();
  };

  // ✅ Toggle completion
  const toggleTask = async (task: Task) => {
    const { error: err } = await supabase
      .from("tasks")
      .update({ completed: !task.completed })
      .eq("id", task.id);
    if (err) setError(err.message);
    await fetchTasks();
  };

  // ❌ Delete task
  const deleteTask = async (id: string) => {
    const { error: err } = await supabase.from("tasks").delete().eq("id", id);
    if (err) setError(err.message);
    await fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return { tasks, loading, error, addTask, toggleTask, deleteTask, fetchTasks };
}
