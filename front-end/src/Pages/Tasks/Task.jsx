import { useEffect, useState } from "react";
import { getCategories } from "../../api/categories";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../../api/tasks";
import Modal from "../../Components/Modal";
import StatusBadge from "../../Components/StatusBadge";
import TaskDetail from "../../Components/TaskDetail";
import { STATUSES, categoryName, formatDate } from "../../lib/task";

const emptyForm = {
  title: "",
  description: "",
  categoryId: "",
  status: "Todo",
  dueDate: "",
};

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary";

export default function Task() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [detailTask, setDetailTask] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  async function loadData() {
    try {
      setLoading(true);
      setError("");
      const [taskRes, categoryRes] = await Promise.all([
        getTasks({
          status: statusFilter || undefined,
          categoryId: categoryFilter || undefined,
          pageSize: 100,
        }),
        getCategories(),
      ]);
      setTasks(taskRes.data || []);
      setCategories(categoryRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [statusFilter, categoryFilter]);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...emptyForm,
      categoryId: categories[0]?._id || "",
    });
    setFormOpen(true);
  }

  function openEdit(task) {
    setDetailTask(null);
    setEditingId(task._id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      categoryId: task.categoryId?._id || task.categoryId || "",
      status: task.status || "Todo",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
    });
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.categoryId) return;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      categoryId: form.categoryId,
      status: form.status,
      dueDate: form.dueDate || null,
    };

    try {
      setSaving(true);
      setError("");
      if (editingId) {
        await updateTask(editingId, payload);
      } else {
        await createTask(payload);
      }
      closeForm();
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      setError("");
      await updateTaskStatus(id, status);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!confirmId) return;
    try {
      setSaving(true);
      setError("");
      await deleteTask(confirmId);
      setConfirmId(null);
      setDetailTask(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-medium text-text">Task</h1>
          <p className="mt-1 text-sm text-secondary">
            Lihat detail, ubah status, edit, atau hapus task
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          disabled={categories.length === 0}
          className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-navbar disabled:opacity-50"
        >
          Tambah Task
        </button>
      </header>

      {categories.length === 0 && !loading && (
        <p className="rounded-lg border border-warning/40 bg-warning/10 px-3 py-2 text-sm text-warning">
          Buat kategori dulu di menu Category sebelum menambah task.
        </p>
      )}

      {error && (
        <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card px-3 py-3">
        <span className="text-sm text-secondary">Filter:</span>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={fieldClass + " w-auto"}
        >
          <option value="">Semua status</option>
          {STATUSES.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className={fieldClass + " w-auto"}
        >
          <option value="">Semua kategori</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <section className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-border text-secondary">
            <tr>
              <th className="px-4 py-3 font-medium">Judul</th>
              <th className="px-4 py-3 font-medium">Kategori</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Due Date</th>
              <th className="px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-secondary">
                  Memuat task...
                </td>
              </tr>
            ) : tasks.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-secondary">
                  Tidak ada task.
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task._id} className="hover:bg-background/40">
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setDetailTask(task)}
                      className="text-left text-text hover:text-primary hover:underline"
                    >
                      {task.title}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-secondary">
                    {categoryName(task)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-1.5">
                      <StatusBadge status={task.status} />
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(task._id, e.target.value)
                        }
                        className="rounded-lg border border-border bg-background px-2 py-1 text-xs text-text outline-none focus:border-primary"
                      >
                        {STATUSES.map((status) => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-secondary">
                    {formatDate(task.dueDate)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setDetailTask(task)}
                        className="text-sm text-primary hover:underline"
                      >
                        Detail
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(task)}
                        className="text-sm text-secondary hover:text-text hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(task._id)}
                        className="text-sm text-danger hover:underline"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      <Modal
        open={Boolean(detailTask)}
        title="Detail Task"
        onClose={() => setDetailTask(null)}
      >
        <TaskDetail task={detailTask} />
        {detailTask && (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => openEdit(detailTask)}
              className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-navbar"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmId(detailTask._id);
              }}
              className="rounded-lg border border-border px-3 py-2 text-sm text-danger"
            >
              Hapus
            </button>
          </div>
        )}
      </Modal>

      <Modal
        open={formOpen}
        title={editingId ? "Edit Task" : "Tambah Task"}
        onClose={closeForm}
        wide
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm text-secondary" htmlFor="title">
              Judul
            </label>
            <input
              id="title"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              required
              className={fieldClass}
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm text-secondary"
              htmlFor="description"
            >
              Deskripsi
            </label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              rows={3}
              className={fieldClass + " resize-none"}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                className="mb-1 block text-sm text-secondary"
                htmlFor="categoryId"
              >
                Kategori
              </label>
              <select
                id="categoryId"
                value={form.categoryId}
                onChange={(e) => updateField("categoryId", e.target.value)}
                required
                className={fieldClass}
              >
                <option value="" disabled>
                  Pilih kategori
                </option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="mb-1 block text-sm text-secondary"
                htmlFor="status"
              >
                Status
              </label>
              <select
                id="status"
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className={fieldClass}
              >
                {STATUSES.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              className="mb-1 block text-sm text-secondary"
              htmlFor="dueDate"
            >
              Due Date
            </label>
            <input
              id="dueDate"
              type="date"
              value={form.dueDate}
              onChange={(e) => updateField("dueDate", e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeForm}
              className="rounded-lg border border-border px-3 py-2 text-sm text-secondary hover:text-text"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-navbar disabled:opacity-50"
            >
              {saving ? "Menyimpan..." : editingId ? "Simpan" : "Buat"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(confirmId)}
        title="Hapus Task"
        onClose={() => setConfirmId(null)}
      >
        <p className="text-sm text-secondary">
          Yakin ingin menghapus task ini?
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setConfirmId(null)}
            className="rounded-lg border border-border px-3 py-2 text-sm text-secondary hover:text-text"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={saving}
            className="rounded-lg bg-danger px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {saving ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
