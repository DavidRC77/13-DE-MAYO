import { NextRequest } from "next/server";
import { saveBookingServer } from "../../../controllers/petController";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const resultMessage = await saveBookingServer(body);
    return new Response(JSON.stringify({ message: resultMessage }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  }
}
