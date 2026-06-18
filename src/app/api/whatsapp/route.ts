import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, service, branch, specialist, date, time, phone } = body;

    const msg = `Hola 👋\nQuiero confirmar la siguiente cita:\nNombre: ${name || ""}\nServicio: ${service || ""}\nSucursal: ${branch || ""}\nEspecialista: ${specialist || "Cualquier especialista"}\nFecha: ${date || ""}\nHora: ${time || ""}\nQuedo atento(a).`;

    const url = `https://wa.me/573202761748?text=${encodeURIComponent(msg)}`;
    return NextResponse.json({ url });
  } catch (e) {
    console.error("[api/whatsapp]", e);
    return NextResponse.json(
      { error: "Failed to build WhatsApp URL" },
      { status: 500 }
    );
  }
}
