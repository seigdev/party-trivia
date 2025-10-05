import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { content } = await request.json();

    if (!content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    // Create new Q&A entry
    const newQa = await prisma.qa.create({
      data: {
        content: content,
      },
    });

    return NextResponse.json({
      message: "Q&A added successfully",
      qa: {
        id: newQa.id,
        content: newQa.content,
      },
    });
  } catch (error) {
    console.error("Error adding Q&A:", error);
    return NextResponse.json({ error: "Failed to add Q&A" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  try {
    // Get all Q&A entries
    const allQa = await prisma.qa.findMany({
      select: {
        id: true,
        content: true,
      },
      orderBy: {
        id: "desc", // Most recent first
      },
    });

    return NextResponse.json({
      qa: allQa,
      count: allQa.length,
    });
  } catch (error) {
    console.error("Error fetching Q&A:", error);
    return NextResponse.json({ error: "Failed to fetch Q&A" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
