import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  const client = await clientPromise;
  const db = client.db("mydb");
  const items = await db.collection("items").find({}).toArray();
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const client = await clientPromise;
  const db = client.db("mydb");
  const result = await db.collection("items").insertOne(body);
  return NextResponse.json(result, { status: 201 });
}
