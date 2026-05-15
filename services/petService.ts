import { supabase } from "./supabase";
import { IAnimal, PetImage } from "../models/IAnimal";

export async function getAllPets(): Promise<IAnimal[]> {
  const { data, error } = await supabase.from("pets").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data as IAnimal[]) || [];
}

export async function getPetById(id: string): Promise<IAnimal | null> {
  const { data, error } = await supabase.from("pets").select("*").eq("id", id).single();
  if (error) return null;
  return (data as IAnimal) || null;
}

export async function createPet(pet: IAnimal): Promise<IAnimal> {
  const { data, error } = await supabase.from("pets").insert([pet]).select().single();
  if (error) throw error;
  return data as IAnimal;
}

export async function updatePet(id: string, patch: Partial<IAnimal>): Promise<IAnimal> {
  const { data, error } = await supabase.from("pets").update(patch).eq("id", id).select().single();
  if (error) throw error;
  return data as IAnimal;
}

export async function deletePet(id: string): Promise<void> {
  const { error } = await supabase.from("pets").delete().eq("id", id);
  if (error) throw error;
}

// New functions for pet types and booking
export async function getPetTypes() {
  const { data, error } = await supabase.from("pet_types").select("*").order("id");
  if (error) throw error;
  return data;
}

export async function createPetType(nombre: string) {
  const { data, error } = await supabase.from("pet_types").insert([{ nombre }]).select().single();
  if (error) throw error;
  return data;
}

export type BookingPayload = {
  pet: Omit<IAnimal, 'id' | 'created_at'> & { tipo_id?: string | null };
  owner: {
    nombre_dueño: string;
    apellido_dueño?: string;
    telefono?: string;
    email?: string;
    direccion?: string;
  };
};

export async function saveBooking(payload: BookingPayload) {
  // Insert pet first
  const { pet, owner } = payload;

  const { data: petCreated, error: petError } = await supabase.from('pets').insert([pet]).select().single();
  if (petError) throw petError;

  const pet_id = (petCreated as any).id;

  const ownerRecord = {
    ...owner,
    pet_id,
  };

  const { data: ownerCreated, error: ownerError } = await supabase.from('owners').insert([ownerRecord]).select().single();
  if (ownerError) throw ownerError;

  // Fetch pet type name for confirmation
  let tipoName = "mascota";
  if (pet.tipo_id) {
    const { data: tipoData } = await supabase.from('pet_types').select('nombre').eq('id', pet.tipo_id).single();
    if (tipoData && (tipoData as any).nombre) tipoName = (tipoData as any).nombre;
  } else if ((pet as any).tipo) {
    tipoName = (pet as any).tipo;
  }

  return {
    pet: petCreated,
    owner: ownerCreated,
    tipo: tipoName,
  };
}

// Image management functions
export async function getPetImages(petId: string): Promise<PetImage[]> {
  const { data, error } = await supabase
    .from("pet_images")
    .select("*")
    .eq("pet_id", petId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data as PetImage[]) || [];
}

export async function addPetImage(petId: string, imageUrl: string): Promise<PetImage> {
  const { data, error } = await supabase
    .from("pet_images")
    .insert([{ pet_id: petId, image_url: imageUrl }])
    .select()
    .single();
  if (error) throw error;
  return data as PetImage;
}

export async function deletePetImage(imageId: string): Promise<void> {
  const { error } = await supabase.from("pet_images").delete().eq("id", imageId);
  if (error) throw error;
}

export async function deletePetImages(petId: string): Promise<void> {
  const { error } = await supabase.from("pet_images").delete().eq("pet_id", petId);
  if (error) throw error;
}
