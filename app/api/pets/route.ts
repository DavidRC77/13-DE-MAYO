import { NextRequest } from "next/server";
import * as petService from "../../../services/petService";

async function getTipoName(tipo_id: string | null | undefined, fallbackTipo?: string) {
  if (tipo_id) {
    try {
      const rows = await petService.getPetTypes();
      const match = (rows || []).find((r: any) => r.id === tipo_id);
      if (match) return match.nombre;
    } catch (_) {}
  }
  return fallbackTipo || 'mascota';
}

export async function GET() {
  try {
    const pets = await petService.getAllPets();
    
    // Agregar imágenes a cada mascota
    const petsWithImages = await Promise.all(
      pets.map(async (pet) => {
        const images = await petService.getPetImages(pet.id!);
        return {
          ...pet,
          imagenes: images.map((img) => img.image_url),
          imageObjects: images,
        };
      })
    );
    
    return new Response(JSON.stringify(petsWithImages), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imagenes = [], ...petData } = body;
    
    const created = await petService.createPet(petData);
    
    // Agregar imágenes a la tabla pet_images
    if (imagenes.length > 0 && created.id) {
      for (const imageUrl of imagenes) {
        if (imageUrl.trim()) {
          await petService.addPetImage(created.id, imageUrl.trim());
        }
      }
    }
    
    const tipoName = await getTipoName(created.tipo_id, (created as any).tipo);
    const message = `Usted ha creado un ${tipoName}: ${created.nombre}`;
    return new Response(JSON.stringify({ data: created, message }), { status: 201 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, imagenes = [], ...patch } = body;
    if (!id) return new Response(JSON.stringify({ error: 'Missing id' }), { status: 400 });
    
    const updated = await petService.updatePet(id, patch);
    
    // Actualizar imágenes: eliminar las viejas y agregar las nuevas
    await petService.deletePetImages(id);
    if (imagenes.length > 0) {
      for (const imageUrl of imagenes) {
        if (imageUrl.trim()) {
          await petService.addPetImage(id, imageUrl.trim());
        }
      }
    }
    
    const message = `Usted modificó a: ${updated.nombre}`;
    return new Response(JSON.stringify({ data: updated, message }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    const { id } = body;
    if (!id) return new Response(JSON.stringify({ error: 'Missing id' }), { status: 400 });
    
    const pet = await petService.getPetById(id);
    const nombre = pet?.nombre || id;
    
    // Eliminar imágenes primero (CASCADE lo hace automáticamente pero por seguridad)
    await petService.deletePetImages(id);
    
    // Luego eliminar la mascota
    await petService.deletePet(id);
    
    const message = `Usted eliminó la mascota: ${nombre}`;
    return new Response(JSON.stringify({ success: true, message }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}
