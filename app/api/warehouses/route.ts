import { NextResponse } from "next/server";

import { addWarehouse, getWarehouses } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json({ data: getWarehouses() });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body?.name || !body?.city || typeof body?.capacity !== "number" || !body?.managerName) {
    return NextResponse.json({ error: "Missing required warehouse fields." }, { status: 400 });
  }

  try {
    const warehouse = addWarehouse({
      name: body.name,
      city: body.city,
      capacity: body.capacity,
      managerName: body.managerName,
    });

    return NextResponse.json({ data: warehouse }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create warehouse." },
      { status: 400 }
    );
  }
}
