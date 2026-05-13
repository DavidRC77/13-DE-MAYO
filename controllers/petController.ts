import { IAnimal } from "../models/IAnimal";
import * as petService from "../services/petService";
import { AnimalFactory } from "../models/Animal";

export async function getPets(): Promise<IAnimal[]> {
  return await petService.getAllPets();
}

export async function createPet(formData: FormData) {
  'use server';
  const nombre = String(formData.get("nombre") || "");
  const raza = String(formData.get("raza") || "");
  const color = String(formData.get("color") || "");
  const tipo = String(formData.get("tipo") || "");

  const animal = AnimalFactory(tipo, { nombre, raza, color });

  const created = await petService.createPet({ nombre, raza, color, tipo });
  return `Usted ha creado un ${created.tipo}: ${created.nombre}`;
}

export async function updatePet(formData: FormData) {
  'use server';
  const id = String(formData.get("id") || "");
  const nombre = String(formData.get("nombre") || "");
  const raza = String(formData.get("raza") || "");
  const color = String(formData.get("color") || "");
  const tipo = String(formData.get("tipo") || "");

  const updated = await petService.updatePet(id, { nombre, raza, color, tipo });
  return `Usted modificó a: ${updated.nombre}`;
}

export async function deletePet(formData: FormData) {
  'use server';
  const id = String(formData.get("id") || "");
  await petService.deletePet(id);
  return `Usted eliminó al animal con ID: ${id}`;
}

// Server-side helper for bookings (can be used by API route)
export async function saveBookingServer(payload: any) {
  // payload validated by API route
  const res = await petService.saveBooking(payload);
  const tipo = res.tipo || 'mascota';
  const nombre = (res.pet as any).nombre;
  return `Usted ha creado un ${tipo}: ${nombre}`;
}
