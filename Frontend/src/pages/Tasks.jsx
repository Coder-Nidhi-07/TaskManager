// Tasks.jsx
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTasks,
  createTask,
  deleteTask,
  toggleTask,
  updateDescription,
} from "../features/taskSlice";

import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { logout } from "../features/authSlice";

export default function Tasks() {
  const dispatch = useDispatch();
  const { list } = useSelector((s) => s.tasks);

  const [form, setForm] = useState({ title: "", description: "" });

  // Filters / UI controls (animations removed)
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all"); // all | completed | pending
  const [sortOrder, setSortOrder] = useState("newest"); // newest | oldest

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleCreate = async () => {
    if (!form.title || !form.description) return;
    await dispatch(createTask(form));
    setForm({ title: "", description: "" });
    dispatch(fetchTasks());
  };

  // client-side filtered & sorted list (non-destructive)
  const filtered = useMemo(() => {
    let arr = Array.isArray(list) ? [...list] : [];
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter(
        (t) =>
          (t.title && t.title.toLowerCase().includes(q)) ||
          (t.description && t.description.toLowerCase().includes(q))
      );
    }
    if (status === "completed") arr = arr.filter((t) => t.completed);
    else if (status === "pending") arr = arr.filter((t) => !t.completed);

    // Sort using id fallback — replace with createdAt if available
    arr.sort((a, b) => {
      if (sortOrder === "newest") return (b.id || 0) - (a.id || 0);
      return (a.id || 0) - (b.id || 0);
    });
    return arr;
  }, [list, query, status, sortOrder]);

  return (
    <>
      <Navbar onLogout={() => dispatch(logout())} />

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Controls */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tasks..."
              className="flex-1 border border-gray-300 px-3 py-2 rounded-md mb-2 sm:mb-0 focus:outline-none focus:ring-2 focus:ring-black text-sm"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-gray-300 px-3 py-2 rounded-md text-sm"
            >
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-gray-300 px-3 py-2 rounded-md text-sm"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>

          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <button
              onClick={() => {
                setQuery("");
                setStatus("all");
                setSortOrder("newest");
              }}
              className="ml-auto text-xs px-2 py-1 border rounded-md"
            >
              Reset filters
            </button>
          </div>
        </div>

        {/* Add task card (compact) */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Add New Task</h2>

          <div className="flex flex-col sm:flex-row sm:items-start sm:gap-3">
            <input
              type="text"
              className="flex-1 border border-gray-300 px-3 py-2 rounded-md mb-3 sm:mb-0 focus:outline-none focus:ring-2 focus:ring-black text-sm"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <input
              type="text"
              className="flex-1 border border-gray-300 px-3 py-2 rounded-md mb-3 sm:mb-0 focus:outline-none focus:ring-2 focus:ring-black text-sm"
              placeholder="Short description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <button
              onClick={handleCreate}
              className="mt-2 sm:mt-0 sm:ml-1 inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:opacity-95 transition"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Tasks grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-1 sm:col-span-2">
              <p className="text-center text-gray-600 text-sm">No tasks match your filters.</p>
            </div>
          ) : (
            filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={(id) => {
                  dispatch(deleteTask(id));
                  dispatch(fetchTasks());
                }}
                onToggle={(id) => {
                  dispatch(toggleTask(id));
                  dispatch(fetchTasks());
                }}
                onUpdate={(id, desc) => {
                  dispatch(updateDescription({ id, description: desc }));
                  dispatch(fetchTasks());
                }}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}
