"use client";

import { ChangeEvent, useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";

type Project = {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
  status: "Completed" | "Ongoing";
  image: string;
};

const defaultProjects: Project[] = [];

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    title: "",
    location: "",
    type: "",
    description: "",
    status: "Completed" as "Completed" | "Ongoing",
    image: "",
  });

  // Load projects
  useEffect(() => {
    const savedProjects = localStorage.getItem("kvm-projects");

    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      setProjects(defaultProjects);
      localStorage.setItem(
        "kvm-projects",
        JSON.stringify(defaultProjects)
      );
    }
  }, []);

  // Save projects
  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);

    localStorage.setItem(
      "kvm-projects",
      JSON.stringify(updatedProjects)
    );
  };

  // Image upload
  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5MB.");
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

  // Add project
  const handleAdd = () => {
    setEditingId(null);

    setForm({
      title: "",
      location: "",
      type: "",
      description: "",
      status: "Completed",
      image: "",
    });

    setShowForm(true);
  };

  // Edit project
  const handleEdit = (project: Project) => {
    setEditingId(project.id);

    setForm({
      title: project.title,
      location: project.location,
      type: project.type,
      description: project.description,
      status: project.status,
      image: project.image,
    });

    setShowForm(true);
  };

  // Save project
  const handleSave = () => {
    if (!form.title.trim()) {
      alert("Please enter project name.");
      return;
    }

    if (!form.location.trim()) {
      alert("Please enter project location.");
      return;
    }

    if (!form.type) {
      alert("Please select project type.");
      return;
    }

    if (editingId !== null) {
      // UPDATE
      const updatedProjects = projects.map((project) =>
        project.id === editingId
          ? {
              ...project,
              title: form.title,
              location: form.location,
              type: form.type,
              description: form.description,
              status: form.status,
              image: form.image || project.image,
            }
          : project
      );

      saveProjects(updatedProjects);
    } else {
      // ADD
      const newProject: Project = {
        id: Date.now(),
        title: form.title,
        location: form.location,
        type: form.type,
        description: form.description,
        status: form.status,
        image: form.image,
      };

      saveProjects([...projects, newProject]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  // Delete
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    const updatedProjects = projects.filter(
      (project) => project.id !== id
    );

    saveProjects(updatedProjects);
  };

  return (
    <div className="min-h-screen">

      {/* Header */}
      <header className="border-b bg-white px-6 py-5 md:px-10">
        <p className="text-sm text-slate-500">
          Website Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-950">
          Projects
        </h1>
      </header>

      <div className="p-6 md:p-10">

        {/* Top Header */}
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
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
          >
            <Plus size={18} />
            Add Project
          </button>

        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mt-8 rounded-3xl border bg-white p-6 shadow-sm md:p-8">

            {/* Form Header */}
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-amber-600">
                  {editingId !== null
                    ? "Edit Project"
                    : "New Project"}
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  {editingId !== null
                    ? "Update Project"
                    : "Add Project"}
                </h2>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              {/* Project Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Project Name
                </label>

                <input
                  type="text"
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                    })
                  }
                  placeholder="Example: Premium Villa Lift"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Location
                </label>

                <input
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      location: e.target.value,
                    })
                  }
                  placeholder="Example: Coimbatore"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              {/* Lift Type */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Lift Type
                </label>

                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      type: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                >
                  <option value="">
                    Select lift type
                  </option>

                  <option value="Home Lift">
                    Home Lift
                  </option>

                  <option value="Villa Lift">
                    Villa Lift
                  </option>

                  <option value="Residential Lift">
                    Residential Lift
                  </option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as
                        | "Completed"
                        | "Ongoing",
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                >
                  <option value="Completed">
                    Completed
                  </option>

                  <option value="Ongoing">
                    Ongoing
                  </option>
                </select>
              </div>

              {/* Image Upload */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold">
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
                        Click to change image
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-h-52 flex-col items-center justify-center p-6 text-center">

                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                        <Upload
                          size={24}
                          className="text-amber-600"
                        />
                      </div>

                      <p className="mt-4 font-semibold text-slate-700">
                        Upload Project Image
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        JPG, PNG, JPEG or WEBP • Max 5MB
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

              {/* Description */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Describe the project..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />

              </div>

            </div>

            {/* Buttons */}
            <div className="mt-7 flex justify-end gap-3">

              <button
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
              >
                {editingId !== null
                  ? "Update Project"
                  : "Save Project"}
              </button>

            </div>

          </div>
        )}

        {/* Empty State */}
        {projects.length === 0 && !showForm && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100">
              <ImageIcon
                size={28}
                className="text-amber-600"
              />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-950">
              No projects yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Add completed or ongoing lift installations
              to showcase them on your website.
            </p>

          </div>
        )}

        {/* Project Cards */}
        {projects.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (
              <div
                key={project.id}
                className="overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg"
              >

                {/* Image */}
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-slate-100">
                    <ImageIcon
                      size={35}
                      className="text-slate-300"
                    />
                  </div>
                )}

                <div className="p-6">

                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <h3 className="text-lg font-bold text-slate-950">
                        {project.title}
                      </h3>

                      <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={15} />
                        {project.location}
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        project.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {project.status}
                    </span>

                  </div>

                  <div className="mt-4 text-sm font-semibold text-amber-600">
                    {project.type}
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {project.description ||
                      "No description added."}
                  </p>

                  {/* Actions */}
                  <div className="mt-6 flex gap-2 border-t pt-5">

                    <button
                      onClick={() => handleEdit(project)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-sm font-semibold hover:bg-slate-200"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(project.id)
                      }
                      className="rounded-lg bg-red-50 px-3 text-red-500 hover:bg-red-100"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}