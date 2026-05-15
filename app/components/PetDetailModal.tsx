"use client";

import React, { useState } from "react";
import ImageCarousel from "./ImageCarousel";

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

type PetDetailModalProps = {
  pet: Pet;
  types: PetType[];
  isOpen: boolean;
  onClose: () => void;
  onEdit: (pet: Pet) => void;
  onDelete: (petId: string, petName: string) => void;
};

export default function PetDetailModal({
  pet,
  types,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}: PetDetailModalProps) {
  if (!isOpen) return null;

  const getTypeNameById = (id?: string | null) => {
    if (!id) return "No especificado";
    return types.find((t) => t.id === id)?.nombre || "Desconocido";
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#1B2B5E] to-blue-700 px-8 py-6 flex items-center justify-between border-b border-blue-800">
          <h2 className="text-2xl font-bold text-white">Detalles de {pet.nombre}</h2>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white text-2xl leading-none transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          {/* Galería de imágenes */}
          {pet.imagenes && pet.imagenes.length > 0 && (
            <div className="w-full h-80 rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <ImageCarousel
                imagenes={pet.imagenes}
                nombre={pet.nombre}
                edad={pet.edad}
              />
            </div>
          )}

          {/* Información básica */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Nombre
              </label>
              <p className="text-lg font-bold text-gray-900">{pet.nombre}</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Tipo
              </label>
              <p className="text-lg font-bold text-gray-900">
                {getTypeNameById(pet.tipo_id)}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Raza
              </label>
              <p className="text-lg font-bold text-gray-900">
                {pet.raza || "No especificada"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Color
              </label>
              <p className="text-lg font-bold text-gray-900">
                {pet.color || "No especificado"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Edad
              </label>
              <p className="text-lg font-bold text-gray-900">
                {pet.edad ? `${pet.edad} años` : "No especificada"}
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Período de Enfermedad
              </label>
              <p className="text-lg font-bold text-gray-900">
                {pet.periodo_enfermedad || "No especificado"}
              </p>
            </div>
          </div>

          {/* Descripción del problema */}
          {pet.descripcion_problema && (
            <div>
              <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                Descripción del Problema
              </label>
              <p className="text-gray-700 bg-gray-50 rounded-lg p-4 border border-gray-200">
                {pet.descripcion_problema}
              </p>
            </div>
          )}

          {/* Información de registro */}
          {pet.created_at && (
            <div className="text-xs text-gray-500 border-t border-gray-200 pt-4">
              Registrado el:{" "}
              {new Date(pet.created_at).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          )}
        </div>

        {/* Footer con acciones */}
        <div className="sticky bottom-0 bg-gray-50 px-8 py-4 flex gap-3 border-t border-gray-200">
          <button
            onClick={() => {
              onEdit(pet);
              onClose();
            }}
            className="flex-1 px-6 py-3 bg-gradient-to-b from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 hover:scale-105 active:scale-100 active:translate-y-1 text-white font-semibold rounded-xl transition-all duration-150 shadow-lg hover:shadow-xl border-b-4 border-amber-800 backdrop-blur-md"
          >
            ✏️ Editar
          </button>
          <button
            onClick={() => {
              onDelete(pet.id, pet.nombre);
              onClose();
            }}
            className="flex-1 px-6 py-3 bg-gradient-to-b from-red-500 to-red-700 hover:from-red-400 hover:to-red-600 hover:scale-105 active:scale-100 active:translate-y-1 text-white font-semibold rounded-xl transition-all duration-150 shadow-lg hover:shadow-xl border-b-4 border-red-900 backdrop-blur-md"
          >
            🗑️ Eliminar
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gradient-to-b from-gray-300 to-gray-400 hover:from-gray-200 hover:to-gray-300 hover:scale-105 active:scale-100 active:translate-y-1 text-gray-800 font-semibold rounded-xl transition-all duration-150 shadow-md hover:shadow-lg border-b-4 border-gray-600 backdrop-blur-md"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
