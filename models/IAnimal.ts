export interface IAnimal {
  id?: string;
  nombre: string;
  raza: string;
  color: string;
  edad?: number | null;
  tipo?: string;
  tipo_id?: string | null;
  periodo_enfermedad?: string | null;
  descripcion_problema?: string | null;
  created_at?: string | null;
}

export interface PetImage {
  id: string;
  pet_id: string;
  image_url: string;
  created_at: string;
}
