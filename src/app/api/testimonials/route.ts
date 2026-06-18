import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { mapTestimonial } from "@/lib/mappers";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const testimonials = await db.testimonial.findMany({
      orderBy: { date: "desc" },
    });

    let mapped = testimonials.map(mapTestimonial);
    if (category && category !== "all") {
      mapped = mapped.filter((t) => t.serviceCategory === category);
    }

    return NextResponse.json({ testimonials: mapped });
  } catch (e) {
    console.error("[api/testimonials]", e);
    return NextResponse.json(
      { error: "Failed to fetch testimonials" },
      { status: 500 }
    );
  }
}
