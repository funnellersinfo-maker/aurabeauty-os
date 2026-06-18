import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapSpecialist } from "@/lib/mappers";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const branchId = searchParams.get("branchId");

    const specialists = await db.specialist.findMany({
      orderBy: { rating: "desc" },
    });

    let mapped = specialists.map(mapSpecialist);

    if (category) {
      mapped = mapped.filter((s) => s.categories.includes(category));
    }
    if (branchId) {
      mapped = mapped.filter((s) => s.branchIds.includes(branchId));
    }

    return NextResponse.json({ specialists: mapped });
  } catch (e) {
    console.error("[api/specialists]", e);
    return NextResponse.json(
      { error: "Failed to fetch specialists" },
      { status: 500 }
    );
  }
}
