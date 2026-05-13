import { NextRequest } from "next/server";
import * as petService from "../../../services/petService";

export async function GET() {
  try {
    const types = await petService.getPetTypes();
    return new Response(JSON.stringify(types), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { nombre } = await req.json();
    const created = await petService.createPetType(nombre);
    return new Response(JSON.stringify(created), { status: 201 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}
