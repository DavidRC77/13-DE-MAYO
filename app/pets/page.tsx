"use client";

import React, { useEffect, useState } from "react";

type Pet = {
  id: string;
  nombre: string;
  raza: string;
  color: string;
  edad?: string | null;
  tipo_id?: string | null;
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
  const [form, setForm] = useState<any>({ nombre: "", raza: "", color: "", edad: "", tipo_id: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => { 
    fetchAll(); 
    fetchTypes(); 
  }, []);

  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  async function fetchAll() {
    setLoading(true);
    try {
      const res = await fetch('/api/pets');
      const data = await res.json();
      setPets(data || []);
    } catch (err) { 
      console.error(err);
      addToast('Error al cargar mascotas', 'error');
    }
    setLoading(false);
  }

  async function fetchTypes() {
    try {
      const res = await fetch('/api/pet_types');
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
      const res = await fetch('/api/pets', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(form) 
      });
      const payload = await res.json();
      if (res.ok) {
        addToast(payload.message, 'success');
        await fetchAll();
        closeModal();
      } else {
        addToast(payload.error || 'Error al crear mascota', 'error');
      }
    } catch (err) { 
      console.error(err);
      addToast('Error al crear mascota', 'error');
    }
    setCreating(false);
  }

  function startEdit(p: Pet) {
    setEditingId(p.id);
    setForm({ nombre: p.nombre, raza: p.raza, color: p.color, edad: p.edad || '', tipo_id: p.tipo_id || '' });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingId(null);
    setForm({ nombre: "", raza: "", color: "", edad: "", tipo_id: "" });
  }

  function openCreateModal() {
    setEditingId(null);
    setForm({ nombre: "", raza: "", color: "", edad: "", tipo_id: "" });
    setShowModal(true);
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editingId) return;
    try {
      const res = await fetch('/api/pets', { 
        method: 'PUT', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ id: editingId, ...form }) 
      });
      const payload = await res.json();
      if (res.ok) {
        addToast(payload.message, 'success');
        closeModal();
        await fetchAll();
      } else {
        addToast(payload.error || 'Error al actualizar', 'error');
      }
    } catch (err) { 
      console.error(err);
      addToast('Error al actualizar mascota', 'error');
    }
  }

  async function handleDelete(petId: string, petName: string) {
    if (!confirm(`¿Eliminar a ${petName}?`)) return;
    try {
      const res = await fetch('/api/pets', { 
        method: 'DELETE', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ id: petId }) 
      });
      const payload = await res.json();
      if (res.ok) {
        addToast(payload.message, 'success');
        await fetchAll();
      } else {
        addToast(payload.error || 'Error al eliminar', 'error');
      }
    } catch (err) { 
      console.error(err);
      addToast('Error al eliminar mascota', 'error');
    }
  }

  const getTypeNameById = (id?: string | null) => {
    if (!id) return '';
    return types.find(t => t.id === id)?.nombre || '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Toast Notifications */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-2">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`px-6 py-3 rounded-lg shadow-lg text-sm font-medium text-white max-w-sm animate-in slide-in-from-top-5 ${
              toast.type === 'success' ? 'bg-green-500' :
              toast.type === 'error' ? 'bg-red-500' :
              'bg-blue-500'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Mis Mascotas</h1>
            <p className="text-gray-600">Gestiona el registro de tus mascotas</p>
          </div>
          <button
            onClick={openCreateModal}
            className="px-8 py-3 bg-[#1B2B5E] hover:bg-[#162449] text-white font-semibold rounded-lg transition-colors shadow-md flex items-center gap-2"
          >
            <span>➕</span> Nueva Mascota
          </button>
        </div>

        {/* Pets List Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Mascotas Registradas</h2>
          
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Cargando mascotas...</p>
            </div>
          ) : pets.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-2">No hay mascotas registradas</p>
              <p className="text-sm text-gray-400">Registra tu primera mascota usando el formulario anterior</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map(p => (
                <div key={p.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-6 hover:shadow-lg transition-shadow">
                  {/* Pet Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-2xl">
                      🐾
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-gray-900 truncate">{p.nombre}</h3>
                      <p className="text-sm text-gray-600">{p.raza || 'Raza no especificada'}</p>
                    </div>
                  </div>

                  {/* Pet Details */}
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Color:</span>
                      <span className="font-medium text-gray-900">{p.color || '—'}</span>
                    </div>
                    {p.edad && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Edad:</span>
                        <span className="font-medium text-gray-900">{p.edad} años</span>
                      </div>
                    )}
                    {p.tipo_id && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tipo:</span>
                        <span className="font-medium text-gray-900">{getTypeNameById(p.tipo_id)}</span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.raza && (
                      <span className="text-xs bg-blue-200 text-blue-800 px-3 py-1 rounded-full font-medium">
                        {p.raza}
                      </span>
                    )}
                    {p.edad && (
                      <span className="text-xs bg-green-200 text-green-800 px-3 py-1 rounded-full font-medium">
                        {p.edad}a
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-blue-200">
                    <button 
                      onClick={()=>startEdit(p)} 
                      className="flex-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors text-sm"
                    >
                      ✏️ Editar
                    </button>
                    <button 
                      onClick={()=>handleDelete(p.id, p.nombre)} 
                      className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors text-sm"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal */}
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
              <form onSubmit={editingId ? handleUpdate : handleCreate} className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre *</label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" 
                      placeholder="Nombre de la mascota" 
                      value={form.nombre} 
                      onChange={e=>setForm({...form, nombre:e.target.value})} 
                      required 
                      autoFocus
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Raza</label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" 
                      placeholder="Raza" 
                      value={form.raza} 
                      onChange={e=>setForm({...form, raza:e.target.value})} 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" 
                      placeholder="Color" 
                      value={form.color} 
                      onChange={e=>setForm({...form, color:e.target.value})} 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Edad</label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" 
                      placeholder="Edad (años)" 
                      value={form.edad} 
                      onChange={e=>setForm({...form, edad:e.target.value})} 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                    <select 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" 
                      value={form.tipo_id} 
                      onChange={e=>setForm({...form, tipo_id:e.target.value})}
                    >
                      <option value="">-- Seleccionar --</option>
                      {types.map(t=> <option key={t.id} value={t.id}>{t.nombre}</option>)}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-gray-200">
                  <button 
                    type="submit" 
                    disabled={creating}
                    className="flex-1 px-6 py-3 bg-[#1B2B5E] hover:bg-[#162449] disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors shadow-md"
                  >
                    {editingId ? (creating ? 'Guardando...' : 'Guardar Cambios') : (creating ? 'Creando...' : 'Registrar Mascota')}
                  </button>
                  <button 
                    type="button" 
                    onClick={closeModal}
                    className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
