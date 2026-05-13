import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const body = await req.json();
  const { name, price, description, category, stock } = body;

  const update: Record<string, unknown> = {};
  if (name !== undefined) update.name = name;
  if (price !== undefined) update.price = Number(price);
  if (description !== undefined) update.description = description;
  if (category !== undefined) update.category = category;
  if (stock !== undefined) update.stock = Number(stock);

  const client = await clientPromise;
  const db = client.db("mydb");
  const result = await db
    .collection("products")
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: update },
      { returnDocument: "after" }
    );

  if (!result) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(result);
}
