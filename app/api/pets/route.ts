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
    return new Response(JSON.stringify(pets), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = await petService.createPet(body);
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
    const { id, ...patch } = body;
    if (!id) return new Response(JSON.stringify({ error: 'Missing id' }), { status: 400 });
    const updated = await petService.updatePet(id, patch);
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
    await petService.deletePet(id);
    const message = `Usted eliminó la mascota: ${nombre}`;
    return new Response(JSON.stringify({ success: true, message }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}
