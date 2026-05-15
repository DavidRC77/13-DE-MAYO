"use client";

import React, { useEffect, useState } from "react";
import ImageCarousel from "../components/ImageCarousel";
import PetDetailModal from "../components/PetDetailModal";

type Pet = {
  id: string;
  nombre: string;
  raza: string;
  color: string;
  edad?: string | null;
  tipo_id?: string | null;
  periodo_enfermedad?: string | null;
  descripcion_problema?: string | null;
  imagenes?: string[] | null;
  created_at?: string | null;
};

type PetType = { id: string; nombre: string };

type Toast = {
  id: string;
  message: string;
  type: "success" | "error" | "info";
};

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [types, setTypes] = useState<PetType[]>([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<any>({
    nombre: "",
    raza: "",
    color: "",
    edad: "",
    tipo_id: "",
    periodo_enfermedad: "",
    descripcion_problema: "",
    imagenes: [],
  });
  const [imageUrls, setImageUrls] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  useEffect(() => {
    fetchAll();
    fetchTypes();
  }, []);

  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await fetch("/api/pets");
      const data = await res.json();
      setPets(data || []);
    } catch (err) {
      console.error(err);
      addToast("Error al cargar mascotas", "error");
    }
    setLoading(false);
  }

  async function fetchTypes() {
    try {
      const res = await fetch("/api/pet_types");
      const data = await res.json();
      setTypes(data || []);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const imagenes = imageUrls
        .split("\n")
        .map((url) => url.trim())
        .filter((url) => url.length > 0);

      const payload = {
        ...form,
        imagenes,
      };

      const res = await fetch("/api/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        addToast(data.message, "success");
        await fetchAll();
        closeModal();
      } else {
        addToast(data.error || "Error al crear mascota", "error");
      }
    } catch (err) {
      console.error(err);
      addToast("Error al crear mascota", "error");
    }
    setCreating(false);
  }

  function startEdit(p: Pet) {
    setEditingId(p.id);
    setForm({
      nombre: p.nombre,
      raza: p.raza || "",
      color: p.color || "",
      edad: p.edad || "",
      tipo_id: p.tipo_id || "",
      periodo_enfermedad: p.periodo_enfermedad || "",
      descripcion_problema: p.descripcion_problema || "",
    });
    setImageUrls(p.imagenes ? p.imagenes.join("\n") : "");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingId(null);
    setForm({
      nombre: "",
      raza: "",
      color: "",
      edad: "",
      tipo_id: "",
      periodo_enfermedad: "",
      descripcion_problema: "",
      imagenes: [],
    });
    setImageUrls("");
  }

  function openCreateModal() {
    setEditingId(null);
    setForm({
      nombre: "",
      raza: "",
      color: "",
      edad: "",
      tipo_id: "",
      periodo_enfermedad: "",
      descripcion_problema: "",
      imagenes: [],
    });
    setImageUrls("");
    setShowModal(true);
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editingId) return;
    try {
      const imagenes = imageUrls
        .split("\n")
        .map((url) => url.trim())
        .filter((url) => url.length > 0);

      const res = await fetch("/api/pets", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...form, imagenes }),
      });

      const data = await res.json();
      if (res.ok) {
        addToast(data.message, "success");
        closeModal();
        await fetchAll();
      } else {
        addToast(data.error || "Error al actualizar", "error");
      }
    } catch (err) {
      console.error(err);
      addToast("Error al actualizar mascota", "error");
    }
  }

  async function handleDelete(petId: string, petName: string) {
    if (!confirm(`¿Eliminar a ${petName}?`)) return;
    try {
      const res = await fetch("/api/pets", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: petId }),
      });

      const data = await res.json();
      if (res.ok) {
        addToast(data.message, "success");
        await fetchAll();
        setDetailModalOpen(false);
      } else {
        addToast(data.error || "Error al eliminar", "error");
      }
    } catch (err) {
      console.error(err);
      addToast("Error al eliminar mascota", "error");
    }
  }

  const openDetailModal = (pet: Pet) => {
    setSelectedPet(pet);
    setDetailModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Toast Notifications */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-6 py-3 rounded-lg shadow-lg text-sm font-medium text-white max-w-sm animate-in slide-in-from-top-5 ${
              toast.type === "success"
                ? "bg-green-500"
                : toast.type === "error"
                  ? "bg-red-500"
                  : "bg-blue-500"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Mis Mascotas</h1>
            <p className="text-gray-600">Gestiona el registro de tus mascotas</p>
          </div>
          <button
            onClick={openCreateModal}
            className="px-8 py-3 bg-gradient-to-b from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 hover:scale-105 active:scale-100 active:translate-y-1 text-white font-semibold rounded-xl transition-all duration-150 shadow-xl hover:shadow-2xl border-b-4 border-blue-900 backdrop-blur-md flex items-center gap-2"
          >
            <span>➕</span> Nueva Mascota
          </button>
        </div>

        {/* Pets Gallery Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Mascotas Registradas</h2>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Cargando mascotas...</p>
            </div>
          ) : pets.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-2">No hay mascotas registradas</p>
              <p className="text-sm text-gray-400">
                Registra tu primera mascota usando el botón anterior
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <div
                  key={pet.id}
                  onClick={() => openDetailModal(pet)}
                  className="h-64 rounded-xl overflow-hidden shadow-lg border border-white/20 hover:shadow-2xl hover:scale-105 active:scale-100 transition-all duration-200 cursor-pointer group backdrop-blur-md bg-white/10"
                >
                  <ImageCarousel
                    imagenes={pet.imagenes}
                    nombre={pet.nombre}
                    edad={pet.edad}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPet && (
        <PetDetailModal
          pet={selectedPet}
          types={types}
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          onEdit={(pet) => {
            startEdit(pet);
            setDetailModalOpen(false);
          }}
          onDelete={handleDelete}
        />
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#1B2B5E] to-blue-700 px-8 py-6 flex items-center justify-between border-b border-blue-800">
              <h2 className="text-2xl font-bold text-white">
                {editingId ? "✏️ Editar Mascota" : "➕ Nueva Mascota"}
              </h2>
              <button
                onClick={closeModal}
                className="text-white/70 hover:text-white text-2xl leading-none transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <form
              onSubmit={editingId ? handleUpdate : handleCreate}
              className="p-8 space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre *
                  </label>
                  <input
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Nombre de la mascota"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo
                  </label>
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.tipo_id}
                    onChange={(e) => setForm({ ...form, tipo_id: e.target.value })}
                  >
                    <option value="">-- Seleccionar --</option>
                    {types.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Raza
                  </label>
                  <input
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Raza"
                    value={form.raza}
                    onChange={(e) => setForm({ ...form, raza: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color
                  </label>
                  <input
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Color"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Edad (años)
                  </label>
                  <input
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Edad"
                    value={form.edad}
                    onChange={(e) => setForm({ ...form, edad: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Período de Enfermedad
                  </label>
                  <input
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Ej: 1 semana"
                    value={form.periodo_enfermedad}
                    onChange={(e) =>
                      setForm({ ...form, periodo_enfermedad: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción del Problema
                </label>
                <textarea
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Describe el problema o síntomas..."
                  value={form.descripcion_problema}
                  onChange={(e) =>
                    setForm({ ...form, descripcion_problema: e.target.value })
                  }
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URLs de Imágenes
                </label>
                <textarea
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition font-mono text-xs"
                  placeholder="Pega una URL de imagen por línea&#10;Ej:&#10;https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                  value={imageUrls}
                  onChange={(e) => setImageUrls(e.target.value)}
                  rows={5}
                />
                <p className="text-xs text-gray-500 mt-2">
                  Pega URLs de imágenes, una por línea. Pueden ser imágenes de cualquier
                  servicio (Imgur, Cloudinary, etc.)
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={creating || !form.nombre}
                  className="flex-1 px-6 py-3 bg-gradient-to-b from-green-500 to-green-700 hover:from-green-400 hover:to-green-600 hover:scale-105 active:scale-100 active:translate-y-1 disabled:from-gray-400 disabled:to-gray-500 disabled:hover:scale-100 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-150 shadow-lg hover:shadow-xl border-b-4 border-green-900 disabled:border-gray-600 backdrop-blur-md"
                >
                  {editingId
                    ? creating
                      ? "Guardando..."
                      : "Guardar Cambios"
                    : creating
                      ? "Creando..."
                      : "Registrar Mascota"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-6 py-3 bg-gradient-to-b from-gray-300 to-gray-400 hover:from-gray-200 hover:to-gray-300 hover:scale-105 active:scale-100 active:translate-y-1 text-gray-800 font-medium rounded-xl transition-all duration-150 shadow-md hover:shadow-lg border-b-4 border-gray-600 backdrop-blur-md"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
