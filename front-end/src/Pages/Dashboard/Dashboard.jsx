import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../api/categories";
import { getTasks } from "../../api/tasks";
import Modal from "../../Components/Modal";
import StatusBadge from "../../Components/StatusBadge";
import TaskDetail from "../../Components/TaskDetail";
import { categoryName, formatDate } from "../../lib/task";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detailTask, setDetailTask] = useState(null);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const [categoryRes, taskRes] = await Promise.all([
          getCategories(),
          getTasks({ pageSize: 100 }),
        ]);
        if (!alive) return;
        setCategories(categoryRes.data || []);
        setTasks(taskRes.data || []);
      } catch (err) {
        if (!alive) return;
        setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  const todo = tasks.filter((t) => t.status === "Todo").length;
  const inProgress = tasks.filter((t) => t.status === "InProgress").length;
  const done = tasks.filter((t) => t.status === "Done").length;
  const recent = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createAt || b.createdAt || 0) -
        new Date(a.createAt || a.createdAt || 0),
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-medium text-text">Dashboard</h1>
          <p className="mt-1 text-sm text-secondary">
            Ringkasan task dan kategori
          </p>
        </div>
        <Link
          to="/tasks"
          className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-navbar hover:opacity-90"
        >
          Ke halaman Task
        </Link>
      </header>

      {error && (
        <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}. Pastikan back-end jalan di port 3000.
        </p>
      )}

      {loading ? (
        <p className="text-sm text-secondary">Memuat data...</p>
      ) : (
        <>
          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total", value: tasks.length },
              { label: "To Do", value: todo },
              { label: "In Progress", value: inProgress },
              { label: "Done", value: done },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-card px-4 py-3"
              >
                <p className="text-sm text-secondary">{stat.label}</p>
                <p className="mt-1 text-2xl font-medium text-text">
                  {stat.value}
                </p>
              </div>
            ))}
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="text-sm font-medium text-text">Task terbaru</h2>
                <Link to="/tasks" className="text-sm text-primary hover:underline">
                  Lihat semua
                </Link>
              </div>

              {recent.length === 0 ? (
                <p className="px-4 py-8 text-sm text-secondary">
                  Belum ada task.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {recent.map((task) => (
                    <li key={task._id} className="px-4 py-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => setDetailTask(task)}
                            className="truncate text-left text-sm text-text hover:text-primary hover:underline"
                          >
                            {task.title}
                          </button>
                          <p className="mt-1 text-xs text-secondary">
                            {categoryName(task)} · {formatDate(task.dueDate)}
                          </p>
                        </div>
                        <StatusBadge status={task.status} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h2 className="text-sm font-medium text-text">Kategori</h2>
                <Link
                  to="/categories"
                  className="text-sm text-primary hover:underline"
                >
                  Kelola
                </Link>
              </div>

              {categories.length === 0 ? (
                <p className="px-4 py-8 text-sm text-secondary">
                  Belum ada kategori.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {categories.map((category) => {
                    const count = tasks.filter(
                      (task) =>
                        task.categoryId?._id === category._id ||
                        task.categoryId === category._id,
                    ).length;

                    return (
                      <li
                        key={category._id}
                        className="flex items-center justify-between px-4 py-3"
                      >
                        <span className="text-sm text-text">{category.name}</span>
                        <span className="text-xs text-secondary">
                          {count} task
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </>
      )}

      <Modal
        open={Boolean(detailTask)}
        title="Detail Task"
        onClose={() => setDetailTask(null)}
      >
        <TaskDetail task={detailTask} />
      </Modal>
    </div>
  );
}
