import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapBranch } from "@/lib/mappers";

export async function GET() {
  try {
    const branches = await db.branch.findMany({
      orderBy: [{ isMain: "desc" }, { name: "asc" }],
    });
    return NextResponse.json({ branches: branches.map(mapBranch) });
  } catch (e) {
    console.error("[api/branches]", e);
    return NextResponse.json(
      { error: "Failed to fetch branches" },
      { status: 500 }
    );
  }
}
