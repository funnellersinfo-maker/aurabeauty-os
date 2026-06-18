import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapReservation } from "@/lib/mappers";

export async function GET() {
  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({
      reservations: reservations.map(mapReservation),
    });
  } catch (e) {
    console.error("[api/reservations GET]", e);
    return NextResponse.json(
      { error: "Failed to fetch reservations" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      serviceId,
      serviceTitle,
      branchId,
      branchName,
      specialistId,
      specialistName,
      date,
      time,
      name,
      phone,
      notes,
      price,
      duration,
    } = body;

    if (!serviceId || !branchId || !date || !time || !name) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const reservation = await db.reservation.create({
      data: {
        serviceId,
        serviceTitle,
        branchId,
        branchName,
        specialistId: specialistId ?? null,
        specialistName: specialistName ?? "",
        date,
        time,
        name,
        phone: phone ?? "",
        notes: notes ?? "",
        price: price ?? 0,
        duration: duration ?? 60,
        status: "pre",
      },
    });

    // increment service bookings
    await db.service.update({
      where: { id: serviceId },
      data: { bookings: { increment: 1 } },
    });

    // track analytics
    await db.analyticsEvent.create({
      data: { type: "booking_complete", serviceId },
    });

    return NextResponse.json({
      reservation: mapReservation(reservation),
      whatsappUrl: buildWhatsAppUrl({
        name,
        service: serviceTitle,
        branch: branchName,
        specialist: specialistName || "Cualquier especialista",
        date,
        time,
      }),
    });
  } catch (e) {
    console.error("[api/reservations POST]", e);
    return NextResponse.json(
      { error: "Failed to create reservation" },
      { status: 500 }
    );
  }
}

function buildWhatsAppUrl(data: {
  name: string;
  service: string;
  branch: string;
  specialist: string;
  date: string;
  time: string;
}) {
  const msg = `Hola 👋\nQuiero confirmar la siguiente cita:\nNombre: ${data.name}\nServicio: ${data.service}\nSucursal: ${data.branch}\nEspecialista: ${data.specialist}\nFecha: ${data.date}\nHora: ${data.time}\nQuedo atento(a).`;
  return `https://wa.me/573202761748?text=${encodeURIComponent(msg)}`;
}
