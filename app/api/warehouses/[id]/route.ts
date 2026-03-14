import { NextResponse } from "next/server";

import { deleteWarehouse, updateWarehouse } from "@/lib/demo-store";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function PATCH(request: Request, { params }: RouteContext) {
  const body = await request.json();

  if (!body?.name || !body?.city || typeof body?.capacity !== "number" || !body?.managerName) {
    return NextResponse.json({ error: "Missing required warehouse fields." }, { status: 400 });
  }

  try {
    const warehouse = updateWarehouse(params.id, {
      name: body.name,
      city: body.city,
      capacity: body.capacity,
      managerName: body.managerName,
    });

    return NextResponse.json({ data: warehouse });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update warehouse." },
      { status: 400 }
    );
  }
}

export async function DELETE(_: Request, { params }: RouteContext) {
  try {
    const warehouse = deleteWarehouse(params.id);
    return NextResponse.json({ data: warehouse });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete warehouse." },
      { status: 400 }
    );
  }
}
