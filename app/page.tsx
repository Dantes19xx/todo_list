"use client";

import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Изучить Next.js", completed: false },
    { id: 2, text: "Создать Todo приложение", completed: true },
    { id: 3, text: "Задеплоить на Vercel", completed: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-5xl font-thin text-center text-purple-400 mb-8 tracking-widest uppercase">
          todos
        </h1>

        {/* Input */}
        <div className="bg-white shadow-md rounded-t-lg flex items-center px-4">
          <span className="text-gray-300 text-2xl mr-3">›</span>
          <input
            type="text"
            className="flex-1 py-4 text-gray-700 placeholder-gray-300 outline-none text-lg"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
        </div>

        {/* Todo list */}
        <ul className="bg-white shadow-md divide-y divide-gray-100">
          {filtered.length === 0 && (
            <li className="py-6 text-center text-gray-300 text-sm">
              Нет задач
            </li>
          )}
          {filtered.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center px-4 py-3 group hover:bg-gray-50 transition-colors"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 flex-shrink-0 transition-colors ${
                  todo.completed
                    ? "border-green-400 bg-green-400"
                    : "border-gray-300 hover:border-purple-300"
                }`}
              >
                {todo.completed && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
              <span
                className={`flex-1 text-gray-700 text-lg ${
                  todo.completed ? "line-through text-gray-300" : ""
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-xl leading-none"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {/* Footer */}
        {todos.length > 0 && (
          <div className="bg-white shadow-md rounded-b-lg px-4 py-3 flex items-center justify-between text-sm text-gray-400">
            <span>{activeCount} item{activeCount !== 1 ? "s" : ""} left</span>

            <div className="flex gap-1">
              {(["all", "active", "completed"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2 py-1 rounded capitalize border transition-colors ${
                    filter === f
                      ? "border-purple-300 text-purple-500"
                      : "border-transparent hover:border-gray-200"
                  }`}
                >
                  {f === "all" ? "All" : f === "active" ? "Active" : "Completed"}
                </button>
              ))}
            </div>

            <button
              onClick={clearCompleted}
              className="hover:text-gray-600 transition-colors"
            >
              Clear completed
            </button>
          </div>
        )}

        <p className="text-center text-gray-300 text-xs mt-6">
          Double-click to edit • Press Enter to add
        </p>
      </div>
    </div>
  );
}
