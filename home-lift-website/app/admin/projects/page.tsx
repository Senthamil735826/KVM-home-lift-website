"use client";

import {
  ChangeEvent,
  useEffect,
  useState,
} from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  MapPin,
  Loader2,
} from "lucide-react";

type ProjectStatus =
  | "Completed"
  | "Ongoing"
  | "Inactive";

type Project = {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
  status: ProjectStatus;
  image: string;
};

type ProjectForm = {
  title: string;
  location: string;
  type: string;
  description: string;
  status: ProjectStatus;
  image: string;
};

const emptyForm: ProjectForm = {
  title: "",
  location: "",
  type: "",
  description: "",
  status: "Completed",
  image: "",
};

const validStatuses: ProjectStatus[] = [
  "Completed",
  "Ongoing",
  "Inactive",
];

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  /* ========================= LOAD PROJECTS ========================= */

  const loadProjects = async () => {
    try {
      setError("");

      const response = await fetch("/api/projects", {
        method: "GET",
        cache: "no-store",
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        if (response.status === 401) {
          window.location.replace("/admin/login");
          return;
        }

        throw new Error(`Failed to load projects: ${response.status}`);
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid projects data received.");
      }

      setProjects(data as Project[]);
    } catch (error) {
      console.error("Load projects error:", error);

      setError(
        error instanceof Error ? error.message : "Unable to load projects."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  /* ========================= IMAGE UPLOAD ========================= */

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result as string,
      }));
    };

    reader.readAsDataURL(file);
  };

  /* ========================= ADD PROJECT ========================= */

  const handleAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setShowForm(true);
  };

  /* ========================= EDIT PROJECT ========================= */

  const handleEdit = (project: Project) => {
    setEditingId(project.id);

    setForm({
      title: project.title || "",
      location: project.location || "",
      type: project.type || "",
      description: project.description || "",
      status: validStatuses.includes(project.status)
        ? project.status
        : "Completed",
      image: project.image || "",
    });

    setError("");
    setShowForm(true);

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  };

  /* ========================= SAVE PROJECT ========================= */

  const handleSave = async () => {
    if (!form.title.trim()) {
      alert("Please enter project name.");
      return;
    }

    if (!form.location.trim()) {
      alert("Please enter project location.");
      return;
    }

    if (!form.type.trim()) {
      alert("Please select project type.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId !== null) {
        const response = await fetch("/api/projects", {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            id: editingId,
            title: form.title.trim(),
            location: form.location.trim(),
            type: form.type.trim(),
            description: form.description.trim(),
            status: form.status,
            image: form.image,
          }),
        });

        if (response.status === 401) {
          window.location.replace("/admin/login");
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to update project.");
        }

        setProjects((previous) =>
          previous.map((project) =>
            project.id === editingId ? data.project : project
          )
        );

        alert("Project updated successfully.");
      } else {
        const response = await fetch("/api/projects", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            title: form.title.trim(),
            location: form.location.trim(),
            type: form.type.trim(),
            description: form.description.trim(),
            status: form.status,
            image: form.image,
          }),
        });

        if (response.status === 401) {
          window.location.replace("/admin/login");
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to create project.");
        }

        setProjects((previous) => [...previous, data.project]);

        alert("Project created successfully.");
      }

      setShowForm(false);
      setEditingId(null);
      setForm({ ...emptyForm });
    } catch (error) {
      console.error("Save project error:", error);

      const message =
        error instanceof Error ? error.message : "Failed to save project.";

      setError(message);
      alert(message);
    } finally {
      setSaving(false);
    }
  };

  /* ========================= DELETE PROJECT ========================= */

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      const response = await fetch(`/api/projects?id=${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      if (response.status === 401) {
        window.location.replace("/admin/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete project.");
      }

      setProjects((previous) =>
        previous.filter((project) => project.id !== id)
      );

      if (editingId === id) {
        setEditingId(null);
        setShowForm(false);
        setForm({ ...emptyForm });
      }

      alert("Project deleted successfully.");
    } catch (error) {
      console.error("Delete project error:", error);

      const message =
        error instanceof Error ? error.message : "Failed to delete project.";

      setError(message);
      alert(message);
    } finally {
      setDeletingId(null);
    }
  };

  /* ========================= CLOSE FORM ========================= */

  const handleCloseForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
  };

  /* ========================= DESCRIPTION EXPAND ========================= */

  const isLongDescription = (description: string) => description.length > 150;

  const handleToggleDescription = (id: number) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  /* ========================= RENDER ========================= */

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white px-6 py-5 md:px-10">
        <p className="text-sm text-slate-500">Website Management</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">Projects</h1>
      </header>

      <div className="p-6 md:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-950">
              Project Portfolio
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage projects displayed on the website.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {showForm && (
          <div className="mt-8 overflow-hidden rounded-3xl border bg-white shadow-sm">
            <div className="flex items-center justify-between border-b px-6 py-5 md:px-8">
              <div>
                <p className="text-sm font-medium text-amber-600">
                  {editingId !== null ? "Edit Project" : "New Project"}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  {editingId !== null ? "Update Project" : "Add Project"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                disabled={saving}
                className="rounded-xl p-2.5 transition hover:bg-slate-100 disabled:opacity-50"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Project Image
                  </label>

                  <label className="block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-amber-500">
                    {form.image ? (
                      <div>
                        <img
                          src={form.image}
                          alt="Project preview"
                          className="h-64 w-full object-cover"
                        />
                        <div className="flex items-center justify-center gap-2 py-4 text-sm font-medium text-slate-500">
                          <Upload size={17} />
                          Change Image
                        </div>
                      </div>
                    ) : (
                      <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                          <Upload size={24} className="text-amber-600" />
                        </div>
                        <p className="mt-4 font-semibold text-slate-700">
                          Upload Project Image
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          JPG, PNG, JPEG or WEBP
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Maximum 5MB
                        </p>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-900">
                      Project Name
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="Example: Premium Villa Lift"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-900">
                      Location
                    </label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      placeholder="Example: Coimbatore"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-900">
                      Lift Type
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    >
                      <option value="">Select lift type</option>
                      <option value="Home Lift">Home Lift</option>
                      <option value="Villa Lift">Villa Lift</option>
                      <option value="Residential Lift">
                        Residential Lift
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-900">
                      Status
                    </label>
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          status: e.target.value as ProjectStatus,
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    >
                      <option value="Completed">Completed</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-900">
                      Description
                    </label>
                    <textarea
                      rows={5}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      placeholder="Describe the project..."
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      {editingId !== null ? (
                        <>
                          <Pencil size={17} />
                          Update Project
                        </>
                      ) : (
                        <>
                          <Plus size={17} />
                          Save Project
                        </>
                      )}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="mt-10 rounded-3xl border bg-white py-20 text-center shadow-sm">
            <div className="mx-auto flex h-10 w-10 items-center justify-center">
              <Loader2 size={32} className="animate-spin text-amber-500" />
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Loading projects...
            </p>
          </div>
        )}

        {!loading && projects.length === 0 && !showForm && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100">
              <ImageIcon size={28} className="text-amber-600" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-950">
              No projects yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Add completed or ongoing lift installations to showcase them on
              your website.
            </p>
          </div>
        )}

        {/* PROJECT CARDS — 3 GRID */}
        {!loading && projects.length > 0 && (
          <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const isExpanded = expandedId === project.id;
              const hasLongDescription = isLongDescription(
                project.description || ""
              );

              return (
                <div
                  key={project.id}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg"
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-52 w-full shrink-0 object-cover"
                    />
                  ) : (
                    <div className="flex h-52 shrink-0 items-center justify-center bg-slate-100">
                      <ImageIcon size={35} className="text-slate-300" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold text-slate-950">
                          {project.title}
                        </h3>

                        <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                          <MapPin size={15} />
                          <span className="truncate">{project.location}</span>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          project.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : project.status === "Ongoing"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="mt-4 text-sm font-semibold text-amber-600">
                      {project.type}
                    </div>

                    {/* DESCRIPTION — fixed height when collapsed, expands on "More" */}
                    <div
                      className={`mt-3 overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                        isExpanded ? "max-h-[1000px]" : "max-h-[72px]"
                      }`}
                    >
                      <p
                        className={`text-sm leading-6 text-slate-500 ${
                          isExpanded ? "" : "line-clamp-3"
                        }`}
                      >
                        {project.description || "No description added."}
                      </p>
                    </div>

                    {hasLongDescription && (
                      <button
                        type="button"
                        onClick={() => handleToggleDescription(project.id)}
                        className="mt-2 self-start text-sm font-semibold text-amber-600 transition hover:text-amber-700"
                      >
                        {isExpanded ? "Back" : "More"}
                      </button>
                    )}

                    {/* ACTIONS — pinned to bottom via mt-auto so cards line up */}
                    <div className="mt-auto flex gap-2 border-t pt-5">
                      <button
                        type="button"
                        onClick={() => handleEdit(project)}
                        disabled={deletingId !== null}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 disabled:opacity-50"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(project.id)}
                        disabled={deletingId === project.id}
                        className="rounded-lg bg-red-50 px-3 text-red-500 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label="Delete project"
                      >
                        {deletingId === project.id ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <Trash2 size={17} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}