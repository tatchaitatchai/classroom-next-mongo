import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  const client = await clientPromise;
  const db = client.db("mydb");
  const products = await db
    .collection("products")
    .find({})
    .limit(10)
    .toArray();
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, price, description, category, stock } = body;

  if (!name || price === undefined) {
    return NextResponse.json(
      { error: "name and price are required" },
      { status: 400 }
    );
  }

  const product = {
    name,
    price: Number(price),
    description: description ?? "",
    category: category ?? "general",
    stock: Number(stock ?? 0),
    createdAt: new Date(),
  };

  const client = await clientPromise;
  const db = client.db("mydb");
  const result = await db.collection("products").insertOne(product);

  return NextResponse.json({ ...product, _id: result.insertedId }, { status: 201 });
}
