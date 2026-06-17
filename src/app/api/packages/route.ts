import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapPackage } from "@/lib/mappers";

export async function GET() {
  try {
    const packages = await db.package.findMany({
      orderBy: { price: "asc" },
    });
    return NextResponse.json({ packages: packages.map(mapPackage) });
  } catch (e) {
    console.error("[api/packages]", e);
    return NextResponse.json(
      { error: "Failed to fetch packages" },
      { status: 500 }
    );
  }
}
