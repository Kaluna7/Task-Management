import { useEffect, useState } from "react";
import { createCategory, getCategories } from "../../api/categories";
import { formatDate } from "../../lib/task";

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCategories() {
    try {
      setLoading(true);
      setError("");
      const res = await getCategories();
      setCategories(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");
      await createCategory(name.trim());
      setName("");
      setSuccess("Kategori berhasil dibuat.");
      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-medium text-text">Category</h1>
        <p className="mt-1 text-sm text-secondary">
          Buat kategori dulu sebelum menambah task
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-xl border border-border bg-card p-4"
        >
          <h2 className="mb-3 text-sm font-medium text-text">Tambah kategori</h2>

          <label className="mb-1 block text-sm text-secondary" htmlFor="name">
            Nama
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            placeholder="Contoh: Kerja"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary"
          />

          {error && <p className="mt-2 text-sm text-danger">{error}</p>}
          {success && <p className="mt-2 text-sm text-success">{success}</p>}

          <button
            type="submit"
            disabled={saving || !name.trim()}
            className="mt-3 w-full rounded-lg bg-primary px-3 py-2 text-sm font-medium text-navbar disabled:opacity-50"
          >
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </form>

        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-medium text-text">Daftar kategori</h2>
            <span className="text-xs text-secondary">{categories.length} item</span>
          </div>

          {loading ? (
            <p className="px-4 py-8 text-sm text-secondary">Memuat...</p>
          ) : categories.length === 0 ? (
            <p className="px-4 py-8 text-sm text-secondary">
              Belum ada kategori. Isi form di kiri.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-secondary">
                <tr>
                  <th className="px-4 py-2 font-medium">No</th>
                  <th className="px-4 py-2 font-medium">Nama</th>
                  <th className="px-4 py-2 font-medium">Dibuat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {categories.map((category, index) => (
                  <tr key={category._id}>
                    <td className="px-4 py-3 text-secondary">{index + 1}</td>
                    <td className="px-4 py-3 text-text">{category.name}</td>
                    <td className="px-4 py-3 text-secondary">
                      {formatDate(category.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
