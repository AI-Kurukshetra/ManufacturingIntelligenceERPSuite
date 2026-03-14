import { NextResponse } from "next/server";

import { addProduct, getProducts } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json({ data: getProducts() });
}

export async function POST(request: Request) {
  const body = await request.json();

  const warehouseId = body?.warehouseId ?? body?.warehouse;

  if (!body?.name || !body?.sku || !body?.category || !warehouseId || typeof body?.unitCost !== "number") {
    return NextResponse.json({ error: "Missing required product fields." }, { status: 400 });
  }

  try {
    const product = addProduct({
      name: body.name,
      sku: body.sku,
      category: body.category,
      unitCost: body.unitCost,
      warehouseId,
    });

    return NextResponse.json({ data: product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create product." },
      { status: 400 }
    );
  }
}
