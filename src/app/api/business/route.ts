import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapBusiness } from "@/lib/mappers";

export async function GET() {
  try {
    const b = await db.businessConfig.findUnique({ where: { id: "singleton" } });
    if (!b) {
      return NextResponse.json(
        { error: "Business config not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ business: mapBusiness(b) });
  } catch (e) {
    console.error("[api/business]", e);
    return NextResponse.json(
      { error: "Failed to fetch business config" },
      { status: 500 }
    );
  }
}
