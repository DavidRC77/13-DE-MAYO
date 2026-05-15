-- Schema de la base de datos para Tienda de Mascotas
-- Ejecutar en Supabase SQL editor o con psql (ajustar schema/orden si es necesario).

CREATE TABLE public.pet_types (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  nombre text NOT NULL UNIQUE,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT pet_types_pkey PRIMARY KEY (id)
);

CREATE TABLE public.pets (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  raza text NOT NULL,
  color text NOT NULL,
  edad text,
  tipo_id uuid,
  periodo_enfermedad text,
  descripcion_problema text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT pets_pkey PRIMARY KEY (id),
  CONSTRAINT pets_tipo_id_fkey FOREIGN KEY (tipo_id) REFERENCES public.pet_types(id)
);

CREATE TABLE public.pet_images (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  pet_id uuid NOT NULL,
  image_url text NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT pet_images_pkey PRIMARY KEY (id),
  CONSTRAINT pet_images_pet_id_fkey FOREIGN KEY (pet_id) REFERENCES public.pets(id) ON DELETE CASCADE
);

CREATE TABLE public.owners (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  "nombre_dueño" text NOT NULL,
  "apellido_dueño" text,
  telefono text,
  email text,
  direccion text,
  pet_id uuid,
  CONSTRAINT owners_pkey PRIMARY KEY (id),
  CONSTRAINT owners_pet_id_fkey FOREIGN KEY (pet_id) REFERENCES public.pets(id)
);

-- Índices recomendados
CREATE INDEX IF NOT EXISTS idx_pets_tipo_id ON public.pets(tipo_id);
CREATE INDEX IF NOT EXISTS idx_pet_images_pet_id ON public.pet_images(pet_id);
CREATE INDEX IF NOT EXISTS idx_owners_pet_id ON public.owners(pet_id);
CREATE INDEX IF NOT EXISTS idx_pets_created_at ON public.pets(created_at DESC);
