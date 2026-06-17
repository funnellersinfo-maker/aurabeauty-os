import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapService } from "@/lib/mappers";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const services = await db.service.findMany({
      where: {
        active: true,
        ...(category && category !== "all" ? { category } : {}),
      },
      orderBy: { bookings: "desc" },
    });

    let mapped = services.map(mapService);

    if (search) {
      const q = search.toLowerCase();
      mapped = mapped.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.benefits.some((b) => b.toLowerCase().includes(q))
      );
    }

    return NextResponse.json({ services: mapped });
  } catch (e) {
    console.error("[api/services]", e);
    return NextResponse.json(
      { error: "Failed to fetch services" },
      { status: 500 }
    );
  }
}
